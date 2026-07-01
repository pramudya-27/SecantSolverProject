import React, {useState, useEffect} from "react";
import {motion, AnimatePresence} from "framer-motion";
import InputForm from "./components/InputForm";
import ResultCard from "./components/ResultCard";
import IterationTable from "./components/IterationTable";
import ErrorChart from "./components/ErrorChart";
import FunctionChart from "./components/FunctionChart";
import {solveSecant} from "./utils/secant";
import {formatNumber} from "./utils/format";
import Interactive3DCard from "./components/Interactive3DCard";
import logoImg from "./assets/logo.png";

export default function App() {
  const [inputs, setInputs] = useState({
    funcStr: "x^3 - x - 2",
    x0: "1",
    x1: "2",
    tol: "0.0001",
    maxIter: "50",
  });

  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("calculator"); // 'calculator' atau 'history'

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem("secant_history");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Error reading history from localStorage:", e);
      return [];
    }
  });

  useEffect(() => {
    handleCalculate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCalculate = () => {
    const {funcStr, x0, x1, tol, maxIter} = inputs;

    if (!funcStr || x0 === "" || x1 === "" || tol === "" || maxIter === "") {
      setResult({status: "Error", errorMessage: "Semua field harus diisi."});
      return;
    }

    const tolNum = parseFloat(tol);
    const maxIterNum = parseInt(maxIter, 10);

    if (isNaN(tolNum) || tolNum <= 0) {
      setResult({
        status: "Error",
        errorMessage: "Toleransi harus berupa angka positif valid.",
      });
      return;
    }
    if (isNaN(maxIterNum) || maxIterNum <= 0) {
      setResult({
        status: "Error",
        errorMessage: "Maksimal iterasi harus berupa angka positif valid.",
      });
      return;
    }

    const res = solveSecant(
      funcStr,
      parseFloat(x0),
      parseFloat(x1),
      tolNum,
      maxIterNum,
    );
    setResult(res);

    if (res.status !== "Error") {
      const newItem = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        inputs: {funcStr, x0, x1, tol, maxIter},
        root: res.root,
        status: res.status,
        iterCount: res.iterations.length,
      };

      setHistory((prev) => {
        const hasPrev = prev && prev.length > 0 && prev[0] && prev[0].inputs;
        const isDuplicate =
          hasPrev &&
          prev[0].inputs.funcStr === funcStr &&
          prev[0].inputs.x0 === x0 &&
          prev[0].inputs.x1 === x1 &&
          prev[0].inputs.tol === tol &&
          prev[0].inputs.maxIter === maxIter;

        if (isDuplicate) return prev;

        const updated = [newItem, ...prev].slice(0, 10);
        localStorage.setItem("secant_history", JSON.stringify(updated));
        return updated;
      });
    }
  };

  const handleReset = () => {
    setInputs({funcStr: "", x0: "", x1: "", tol: "", maxIter: ""});
    setResult(null);
  };

  const handleUseExample = () => {
    setInputs({
      funcStr: "x^3 - x - 2",
      x0: "1",
      x1: "2",
      tol: "0.0001",
      maxIter: "50",
    });
  };

  const handleLoadHistory = (item) => {
    console.log("Loading history item:", item);
    if (!item || !item.inputs) {
      console.warn("Invalid history item or missing inputs:", item);
      return;
    }
    setInputs(item.inputs);
    const res = solveSecant(
      item.inputs.funcStr || "",
      parseFloat(item.inputs.x0 || 0),
      parseFloat(item.inputs.x1 || 0),
      parseFloat(item.inputs.tol || 0.0001),
      parseInt(item.inputs.maxIter || 50, 10),
    );
    setResult(res);
    setActiveTab("calculator");
  };

  const handleDeleteHistoryItem = (id, e) => {
    e.stopPropagation();
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem("secant_history", JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearAllHistory = () => {
    setHistory([]);
    localStorage.removeItem("secant_history");
  };

  // Variabel variasi Framer Motion untuk transisi page
  const pageVariants = {
    initial: {opacity: 0, x: -20},
    in: {opacity: 1, x: 0},
    out: {opacity: 0, x: 20},
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5,
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 glass-panel border-b-0 border-b-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center h-16">
          <div className="flex items-center space-x-3 group cursor-default">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow-[0_0_10px_rgba(255,215,0,0.3)] group-hover:shadow-[0_0_20px_rgba(255,215,0,0.65)] transition-all duration-300 bg-white/10">
              <img src={logoImg} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-transparent text-chrome">
              Secant<span className="text-neutral-400">Solver</span>
            </span>
          </div>
          <div className="flex space-x-2 bg-gray-900/60 p-1 rounded-xl border border-gray-800">
            <button
              onClick={() => setActiveTab("calculator")}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                activeTab === "calculator"
                  ? "btn-chrome-light glow-border"
                  : "text-gray-400 hover:text-white hover:bg-gray-850"
              }`}
            >
              Calculator
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "history"
                  ? "btn-chrome-light glow-border"
                  : "text-gray-400 hover:text-white hover:bg-gray-850"
              }`}
            >
              History
              {history.length > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${activeTab === "history" ? "bg-gray-800 text-gray-200" : "bg-gray-800/50 text-gray-400"}`}
                >
                  {history.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT WITH PAGE TRANSITIONS */}
      <main className="flex-grow w-full max-w-7xl mx-auto p-4 pb-12 z-10">
        <AnimatePresence mode="wait">
          {activeTab === "calculator" ? (
            <motion.div
              key="calculator"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="space-y-8"
            >
              {/* Section Rumus */}
              <Interactive3DCard className="relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-800/10 to-neutral-950/10 opacity-50"></div>
                <h2 className="text-xl font-bold mb-4 text-neutral-200 relative z-10">
                  Rumus Iterasi Secant
                </h2>
                <div className="bg-neutral-950/80 p-6 rounded-xl flex items-center justify-center overflow-x-auto border border-neutral-800 shadow-inner relative z-10 group-hover:border-neutral-700/50 transition-colors duration-500">
                  <code className="text-lg md:text-xl font-mono text-neutral-300 font-bold whitespace-nowrap flex items-center justify-center gap-2">
                    <span>
                      x<sub className="text-xs text-neutral-500">i+1</sub> = x
                      <sub className="text-xs text-neutral-500">i</sub> - f(x
                      <sub className="text-xs text-neutral-500">i</sub>)
                      &times;{" "}
                    </span>
                    <div className="flex flex-col items-center">
                      <span className="border-b-[2px] border-neutral-700 px-2 pb-1 hover:text-white transition-colors">
                        (x<sub className="text-xs text-neutral-500">i</sub> - x
                        <sub className="text-xs text-neutral-500">i-1</sub>)
                      </span>
                      <span className="px-2 pt-1 hover:text-white transition-colors">
                        (f(x<sub className="text-xs text-neutral-500">i</sub>) -
                        f(x<sub className="text-xs text-neutral-500">i-1</sub>))
                      </span>
                    </div>
                  </code>
                </div>
              </Interactive3DCard>
              {/* Layout Grid Top: Input & Result */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <InputForm
                  inputs={inputs}
                  setInputs={setInputs}
                  onCalculate={handleCalculate}
                  onReset={handleReset}
                  onUseExample={handleUseExample}
                />

                {result ? (
                  <ResultCard result={result} funcStr={inputs.funcStr} />
                ) : (
                  <Interactive3DCard className="flex flex-col items-center justify-center p-8 h-full min-h-[350px] text-neutral-500 border border-dashed border-neutral-800">
                    <div className="w-16 h-16 rounded-full bg-neutral-900/50 flex items-center justify-center mb-4 border border-neutral-800 shadow-inner">
                      <svg
                        className="w-8 h-8 text-white/50"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <p className="text-center font-medium">
                      Sistem siap. Masukkan parameter dan klik{" "}
                      <strong className="text-chrome glow-text">
                        Hitung Akar
                      </strong>
                      .
                    </p>
                  </Interactive3DCard>
                )}
              </div>

              {/* Layout Grid Bottom: Charts (Sejajar/Side-by-side) */}
              {result && result.status !== "Error" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch min-h-[400px]">
                  <FunctionChart funcStr={inputs.funcStr} result={result} />
                  <ErrorChart iterations={result.iterations} />
                </div>
              )}

              {/* Tabel Iterasi */}
              {result && result.status !== "Error" && (
                <section className="w-full">
                  <IterationTable iterations={result.iterations} />
                </section>
              )}
            </motion.div>
          ) : (
            /* PAGE HISTORY */
            <div key="history" className="wavy-glass p-6 rounded-2xl max-w-4xl mx-auto border border-neutral-800 shadow-md relative overflow-hidden">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-gray-700/50 pb-5 gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-chrome">
                    Riwayat Komputasi
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">
                    Daftar operasi pencarian akar yang tersimpan secara lokal.
                  </p>
                </div>
                {history.length > 0 && (
                  <button
                    onClick={handleClearAllHistory}
                    className="px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 font-semibold rounded-xl text-sm transition-all duration-300"
                  >
                    Hapus Semua
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="text-center py-20 text-gray-500 space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gray-900 flex items-center justify-center border border-gray-800 shadow-inner">
                    <svg
                      className="w-10 h-10 text-gray-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="font-medium text-lg">
                    Basis data riwayat kosong.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {history.map((item) => (
                      <motion.div
                        initial={{opacity: 0, y: 10}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, scale: 0.95}}
                        key={item.id}
                        onClick={() => handleLoadHistory(item)}
                        className="p-5 rounded-xl border border-gray-700 bg-gray-900/40 hover:bg-gray-800/60 hover:border-gray-500/50 cursor-pointer transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center group shadow-md"
                      >
                        <div className="space-y-3 w-full">
                          <div className="flex justify-between items-center w-full">
                            <div className="flex items-center gap-3">
                              <span className="font-extrabold text-lg text-gray-100 font-mono">
                                f(x) = {item.inputs.funcStr}
                              </span>
                            </div>
                            <span className="text-[10px] text-gray-300 bg-gray-900/30 border border-gray-700/50 px-2.5 py-1 rounded-full font-mono">
                              {item.timestamp}
                            </span>
                          </div>

                          <div className="text-sm text-gray-400 flex flex-wrap gap-x-5 gap-y-2 bg-gray-950/50 p-2.5 rounded-lg border border-gray-800">
                            <span>
                              x₀:{" "}
                              <strong className="text-gray-300">
                                {item.inputs.x0}
                              </strong>
                            </span>
                            <span>
                              x₁:{" "}
                              <strong className="text-gray-300">
                                {item.inputs.x1}
                              </strong>
                            </span>
                            <span>
                              Tol:{" "}
                              <strong className="text-gray-300">
                                {item.inputs.tol}
                              </strong>
                            </span>
                            <span>
                              Iter:{" "}
                              <strong className="text-gray-300">
                                {item.inputs.maxIter}
                              </strong>
                            </span>
                          </div>

                          <div className="text-sm font-bold flex flex-wrap items-center gap-3 pt-1">
                            <span className="text-gray-300 flex items-center gap-2">
                              Akar:{" "}
                              <span className="text-white glow-text bg-gray-800 px-2 py-0.5 rounded">
                                {formatNumber(item.root, 8)}
                              </span>
                            </span>
                            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                            <span className="text-xs text-gray-400">
                              Iterasi:{" "}
                              <span className="text-gray-200">
                                {item.iterCount}
                              </span>
                            </span>
                            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                            <span
                              className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                                item.status === "Konvergen"
                                  ? "bg-gray-800/80 text-gray-200 border border-gray-600/50 shadow-sm"
                                  : "bg-red-900/30 text-red-400 border border-red-800/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => handleDeleteHistoryItem(item.id, e)}
                          className="mt-4 md:mt-0 md:ml-4 text-gray-500 hover:text-red-400 p-2.5 rounded-xl hover:bg-red-500/10 border border-transparent hover:border-red-500/30 transition-all duration-300 flex-shrink-0"
                          title="Hapus riwayat ini"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto py-6 text-center border-t border-gray-800/50 bg-gray-950/80 backdrop-blur-sm z-10 relative">
        <p className="text-gray-500 font-medium tracking-wider text-xs uppercase">
          Metode Numerik <span className="mx-2 text-gray-500/50">•</span>{" "}
          Kelompok 8 <span className="mx-2 text-gray-500/50">•</span>
        </p>
      </footer>
    </div>
  );
}
