import {compile} from "mathjs";
import {hitungXBaru} from "./formula";
import {hitungError} from "./error";

/**
 * Menghitung akar dengan Metode Secant.
 * @param {string} funcStr - String fungsi matematika, misal 'x^3 - x - 2'
 * @param {number} x0 - Nilai tebakan awal 1
 * @param {number} x1 - Nilai tebakan awal 2
 * @param {number} tol - Toleransi error
 * @param {number} maxIter - Maksimal iterasi
 * @returns {object} Object berisi iterations, akar, status, errorMessage
 */
export function solveSecant(funcStr, x0, x1, tol, maxIter) {
  let iterations = [];
  let root = null;
  let status = "Sedang Dihitung";
  let errorMessage = "";

  try {
    // 1. Compile fungsi string menjadi fungsi yang bisa dievaluasi
    const compiledFunc = compile(funcStr);
    const f = (x) => compiledFunc.evaluate({x});

    // Coba evaluasi fungsi untuk memastikan valid
    f(x0);

    let currentX0 = x0;
    let currentX1 = x1;
    let iter = 1;
    let error = Infinity;

    // 2. Lakukan iterasi sampai maxIter
    while (iter <= maxIter) {
      const f0 = f(currentX0);
      const f1 = f(currentX1);

      // Cek pembagian dengan nol
      if (Math.abs(f1 - f0) === 0) {
        status = "Error";
        errorMessage =
          "Pembagian dengan nol terjadi karena f(x1) - f(x0) = 0. Silakan ganti nilai awal.";
        break;
      }

      // 3. Panggil rumus utama Metode Secant dari file terpisah
      const xNew = hitungXBaru(currentX0, currentX1, f0, f1);
      const fNew = f(xNew);

      // 4. Hitung error absolut menggunakan file terpisah.
      error = hitungError(xNew, currentX1);

      // Simpan data iterasi ke array untuk tabel
      iterations.push({
        iterasi: iter,
        x0: currentX0,
        x1: currentX1,
        fx0: f0,
        fx1: f1,
        xBaru: xNew,
        fxBaru: fNew,
        error: error,
      });

      // 5. Cek kondisi berhenti (konvergen)
      if (error < tol) {
        status = "Konvergen";
        root = xNew;
        break;
      }

      // 6. Update nilai untuk iterasi selanjutnya
      currentX0 = currentX1;
      currentX1 = xNew;
      iter++;
    }

    // Jika iterasi selesai tapi belum konvergen
    if (status === "Sedang Dihitung") {
      status = "Tidak Konvergen";
      root = currentX1;
    }

    return {iterations, root, status, errorMessage};
  } catch (err) {
    return {
      iterations: [],
      root: null,
      status: "Error",
      errorMessage:
        "Fungsi tidak valid atau tidak bisa dihitung. Pastikan penulisan benar (contoh: x^3 - x - 2, sin(x)).",
    };
  }
}
