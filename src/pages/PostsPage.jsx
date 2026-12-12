
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../api/client";
import { useAuth } from "../auth/AuthContext";

function formatDate(dateString) {
  if (!dateString) return "Baru saja";

  const date = new Date(dateString);

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function PostsPage() {
  const { token } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await apiRequest("/posts");
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  return (
    <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Our Blog
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Jelajahi artikel dan tutorial terbaru yang
            dikelola secara langsung melalui REST API
            NestJS dan antarmuka modern ReactJS.
          </p>

          {token && (
            <div className="mt-6">
              <Link
                to="/posts/new"
                className="inline-flex items-center gap-2 text-white bg-primary-700 hover:bg-primary-800 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                + Tulis Artikel Baru
              </Link>
            </div>
          )}
        </div>

        {error && (
          <div className="p-4 mb-6 text-sm text-red-800 bg-red-50 rounded-lg dark:bg-gray-800 dark:text-red-400">
            <span className="font-medium">Error:</span> {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse"
              >
                <div className="h-4 w-24 bg-gray-300 dark:bg-gray-700 rounded mb-4" />
                <div className="h-6 w-3/4 bg-gray-300 dark:bg-gray-700 rounded mb-4" />
                <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded mb-2" />
                <div className="h-4 w-5/6 bg-gray-300 dark:bg-gray-700 rounded" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Belum ada artikel
            </h3>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Mulai tulis artikel pertama Anda sekarang.
            </p>

            {token && (
              <Link
                to="/posts/new"
                className="inline-block mt-5 text-white bg-primary-700 rounded-lg px-5 py-2"
              >
                Buat Artikel
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {posts.map((post) => {
              const authorName =
                post.user?.name || "Pengguna";

              const badgeText =
                post.file_name ? "Ada Lampiran" : "Artikel";

              const avatarUrl =
                `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=2563eb&color=fff&size=64`;

              return (
                <article
                  key={post.id}
                  className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-center mb-4 text-gray-500 dark:text-gray-400">
                    <span className="text-xs font-medium text-primary-700 bg-primary-100 dark:bg-primary-900/60 dark:text-primary-300 px-2.5 py-0.5 rounded-full">
                      {badgeText}
                    </span>

                    <span className="text-sm">
                      {formatDate(post.created_at)}
                    </span>
                  </div>

                  <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white hover:text-primary-600 transition-colors">
                    <Link to={`/posts/${post.id}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mb-5 text-gray-600 dark:text-gray-400 line-clamp-3">
                    {post.content}
                  </p>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <img
                        src={avatarUrl}
                        alt={`${authorName} avatar`}
                        className="w-8 h-8 rounded-full"
                      />

                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {authorName}
                      </span>
                    </div>

                    <Link
                      to={`/posts/${post.id}`}
                      className="text-sm font-medium text-primary-600 hover:underline"
                    >
                      Read more →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
