/**
 * Menghitung nilai x baru menggunakan rumus Metode Secant
 * Rumus: x_baru = x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0))
 *
 * File ini dipisah agar mudah ditunjukkan saat presentasi rumus pencarian akar.
 *
 * @param {number} x0 - Nilai tebakan sebelumnya (x_i-1)
 * @param {number} x1 - Nilai tebakan sekarang (x_i)
 * @param {number} fx0 - Hasil fungsi f(x0)
 * @param {number} fx1 - Hasil fungsi f(x1)
 * @returns {number} Nilai x baru (x_i+1)
 */
export function hitungXBaru(x0, x1, fx0, fx1) {
  return x1 - (fx1 * (x1 - x0)) / (fx1 - fx0);
}
