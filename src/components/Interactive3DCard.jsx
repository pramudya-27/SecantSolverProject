import React, { useRef, useState } from 'react';

export default function Interactive3DCard({ children, className, ...props }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [reflection, setReflection] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element.
    const y = e.clientY - rect.top;  // y position within the element.
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max rotation is around 8 degrees
    const rotateX = -((y - centerY) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setRotate({ x: rotateX, y: rotateY });
    setReflection({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
        transition: isHovered 
          ? 'transform 0.05s linear, box-shadow 0.1s ease-out' 
          : 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s ease',
        transformStyle: 'preserve-3d',
        boxShadow: isHovered 
          ? '0 25px 50px -12px rgba(0, 0, 0, 0.75), 0 0 20px rgba(255, 255, 255, 0.15)' 
          : '0 10px 30px -15px rgba(0, 0, 0, 0.5)',
      }}
      className={`relative wavy-glass rounded-2xl p-6 overflow-hidden ${className || ''}`}
      {...props}
    >
      {/* Dynamic light reflection glow overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 350px at ${reflection.x}px ${reflection.y}px, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 60%, transparent 100%)`,
          mixBlendMode: 'overlay',
          zIndex: 2,
        }}
      />
      
      {/* Light sheen sweeping across the card */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0) 70%)',
          transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)',
          transition: isHovered ? 'transform 1.2s cubic-bezier(0.1, 0.8, 0.3, 1)' : 'none',
          zIndex: 3,
        }}
      />

      {/* Content wrapper with 3D elevation */}
      <div 
        className="relative z-10 h-full flex flex-col justify-between"
        style={{ 
          transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)',
          transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
