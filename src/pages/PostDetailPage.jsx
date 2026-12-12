
import { useEffect, useState } from "react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { apiRequest } from "../api/client";
import { useAuth } from "../auth/AuthContext";

function formatDate(dateString) {
  if (!dateString) return "Baru saja";

  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function isImageFile(fileName) {
  return /\.(jpg|jpeg|png|gif|webp)$/i.test(fileName || "");
}

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPost() {
      try {
        const data = await apiRequest(`/posts/${id}`);
        setPost(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Hapus artikel ini beserta lampirannya? Tindakan ini tidak dapat dibatalkan."
    );

    if (!confirmed) return;

    setDeleting(true);
    setError("");

    try {
      await apiRequest(`/posts/${id}`, {
        method: "DELETE",
      });

      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-gray-500">
        Memuat artikel...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <p className="text-red-500">
          {error || "Artikel tidak ditemukan"}
        </p>

        <Link
          to="/"
          className="inline-block mt-4 text-primary-600"
        >
          Kembali ke daftar artikel
        </Link>
      </div>
    );
  }

  const authorName = post.user?.name || "Pengguna";
  const authorEmail = post.user?.email || "";

  const isPostAuthor =
    user &&
    Number(user.id) === Number(post.user_id);

  const avatarUrl =
    `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=2563eb&color=fff&size=128`;

  return (
    <main className="max-w-3xl mx-auto p-6 lg:p-10 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="mb-8">
        <Link
          to="/"
          className="text-sm text-primary-600 hover:underline"
        >
          ← Kembali ke Semua Artikel
        </Link>
      </div>

      <header className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={avatarUrl}
            alt={authorName}
            className="w-14 h-14 rounded-full"
          />

          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">
              {authorName}
            </h3>

            {authorEmail && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {authorEmail}
              </p>
            )}

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {formatDate(post.created_at)}
            </p>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold leading-tight text-gray-900 dark:text-white">
          {post.title}
        </h1>

        {error && (
          <div className="mt-4 p-4 text-sm text-red-800 bg-red-50 rounded-lg dark:bg-gray-700 dark:text-red-400">
            {error}
          </div>
        )}

        {isPostAuthor && (
          <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-200 dark:border-gray-700">
            <Link
              to={`/posts/${id}/edit`}
              className="text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-100 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600"
            >
              Edit Artikel
            </Link>

            <button
              onClick={handleDelete}
              disabled={deleting}
              className="text-sm font-medium text-white bg-red-600 rounded-lg px-4 py-2 hover:bg-red-700 disabled:opacity-50"
            >
              {deleting ? "Menghapus..." : "Delete Artikel"}
            </button>
          </div>
        )}
      </header>

      <div className="text-gray-800 dark:text-gray-200 text-base leading-relaxed whitespace-pre-line">
        {post.content}
      </div>

      {post.file_url && (
        <section className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
            Lampiran
          </h2>

          {isImageFile(post.file_name) && (
            <img
              src={post.file_url}
              alt={post.file_name}
              className="mb-4 max-h-96 rounded-lg border border-gray-200 dark:border-gray-700"
            />
          )}

          <a
            href={post.file_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center font-medium text-primary-600 hover:underline"
          >
            Buka / unduh {post.file_name}
          </a>
        </section>
      )}
    </main>
  );
}
