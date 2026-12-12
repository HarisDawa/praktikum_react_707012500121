
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm max-w-2xl mx-auto my-12 p-8 text-center">
      <h1 className="text-7xl font-extrabold tracking-tight text-primary-600">
        404
      </h1>

      <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
        Halaman Tidak Ditemukan
      </h2>

      <p className="mb-8 text-lg text-gray-500 dark:text-gray-400">
        Maaf, rute frontend yang Anda tuju tidak tersedia
        atau telah dipindahkan.
      </p>

      <Link
        to="/"
        className="inline-flex items-center justify-center text-white bg-primary-700 hover:bg-primary-800 font-medium rounded-lg text-sm px-5 py-2.5"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}
