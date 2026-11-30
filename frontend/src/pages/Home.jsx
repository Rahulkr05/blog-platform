import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { fetchPosts, createPost, updatePost, deletePost } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import PostModal from '../components/PostModal';
import DeleteModal from '../components/DeleteModal';

export default function Home() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const authorFilter = searchParams.get('author') || '';

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const [deletingPost, setDeletingPost] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let ignore = false;

    const loadPosts = async () => {
      try {
        const { data } = await fetchPosts();
        if (!ignore) setPosts(data);
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.detail ||
              'Could not load posts. Make sure FastAPI is running and posts_router is included in main.py.'
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadPosts();
    return () => {
      ignore = true;
    };
  }, []);

  const handleSavePost = async (payload) => {
    if (editingPost) {
      const { data } = await updatePost(editingPost.id, payload);
      setPosts((prev) => prev.map((p) => (p.id === data.id ? data : p)));
    } else {
      const { data } = await createPost(payload);
      setPosts((prev) => [data, ...prev]);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPost) return;
    setIsDeleting(true);
    try {
      await deletePost(deletingPost.id);
      setPosts((prev) => prev.filter((p) => p.id !== deletingPost.id));
      setDeletingPost(null);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete post.');
      setDeletingPost(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredPosts = posts.filter((post) => {
    const matchesAuthor = !authorFilter || post.author === authorFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q);
    return matchesAuthor && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        onNewPost={() => {
          setEditingPost(null);
          setModalOpen(true);
        }}
      />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Latest Posts</h1>
            <p className="text-sm text-slate-500">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, content, author..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        {authorFilter && (
          <div className="mb-5 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
              Filtered by @{authorFilter}
              <button onClick={() => setSearchParams({})}>
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-44 animate-pulse rounded-xl bg-slate-200/70" />
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <p className="text-slate-500">No posts found.</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                isOwner={user?.username === post.author}
                onEdit={(p) => {
                  setEditingPost(p);
                  setModalOpen(true);
                }}
                onDelete={() => setDeletingPost(post)}
                onFilterAuthor={(author) => setSearchParams({ author })}
              />
            ))}
          </div>
        )}
      </main>

      <PostModal
        key={editingPost ? `edit-${editingPost.id}` : `new-${modalOpen}`}
        isOpen={modalOpen}
        initialPost={editingPost}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSavePost}
      />

      <DeleteModal
        isOpen={Boolean(deletingPost)}
        postTitle={deletingPost?.title}
        loading={isDeleting}
        onClose={() => setDeletingPost(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}