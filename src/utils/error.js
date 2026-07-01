/**
 * Menghitung nilai error.
 * 
 * Menggunakan pendekatan Error Absolut: |x_baru - x_lama|
 * (Menghitung selisih jarak mutlak antara iterasi baru dan lama).
 *
 * @param {number} xBaru - Nilai x yang baru dihitung (x_i+1)
 * @param {number} xLama - Nilai x iterasi sebelumnya (x_i)
 * @returns {number} Nilai error mutlak (selalu positif)
 */
export function hitungError(xBaru, xLama) {
  // Return Error Absolut
  return Math.abs(xBaru - xLama);
}
