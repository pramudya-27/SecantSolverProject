/**
 * Memformat angka agar tidak menampilkan notasi eksponensial (e) untuk angka kecil,
 * melainkan desimal biasa yang mudah dibaca oleh dosen saat presentasi.
 *
 * @param {number} num - Angka yang akan diformat
 * @param {number} defaultPrecision - Jumlah angka di belakang koma default
 * @returns {string} Angka terformat dalam bentuk string
 */
export const formatNumber = (num, defaultPrecision = 6) => {
  if (num === null || num === undefined || isNaN(num)) return '-';
  if (num === 0) return '0';

  const absNum = Math.abs(num);

  // Jika angka bulat, kembalikan langsung sebagai string
  if (Number.isInteger(num)) return num.toString();

  // Jika angkanya sangat kecil (misal: di bawah 0.0001)
  if (absNum < 1e-3) {
    // Cari eksponennya (misal 1e-8 -> eksponen -8)
    const exponent = Math.floor(Math.log10(absNum));
    // Tentukan presisi dinamis agar angka pentingnya tidak terpotong (misal 8 + 4 = 12 desimal)
    const requiredPrecision = Math.abs(exponent) + 4;
    
    // Ubah ke format fixed desimal biasa
    let str = Number(num).toFixed(Math.min(requiredPrecision, 16));
    // Bersihkan angka nol berlebih di bagian belakang desimal
    str = str.replace(/0+$/, '');
    // Jika berakhiran dengan titik desimal (misal "0."), buang titiknya
    if (str.endsWith('.')) str = str.slice(0, -1);
    
    return str;
  }

  // Untuk angka normal desimal lainnya
  let str = Number(num).toFixed(defaultPrecision);
  str = str.replace(/\.?0+$/, ''); // Buang trailing zeros
  return str;
};
