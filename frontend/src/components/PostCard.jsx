import { Pencil, Trash2, User } from 'lucide-react';

export default function PostCard({ post, isOwner, onEdit, onDelete, onFilterAuthor }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <button
            onClick={() => onFilterAuthor(post.author)}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <User className="h-3.5 w-3.5" />
            @{post.author}
          </button>

          {isOwner && (
            <div className="flex items-center gap-1">
              <button
                onClick={() => onEdit(post)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-indigo-600"
                title="Edit post"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(post.id)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                title="Delete post"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <h2 className="mb-2 text-xl font-semibold text-slate-900">{post.title}</h2>
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
          {post.content}
        </p>
      </div>
    </article>
  );
}