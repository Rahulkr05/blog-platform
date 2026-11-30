import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PenSquare, Users, BookOpen, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onNewPost }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = (path) =>
    `flex items-center gap-1.5 text-sm font-medium transition ${
      pathname === path ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-lg font-bold tracking-tight text-slate-900">
            Ink<span className="text-indigo-600">Flow</span>
          </Link>

          <nav className="flex items-center gap-5">
            <Link to="/" className={linkClass('/')}>
              <BookOpen className="h-4 w-4" />
              Feed
            </Link>
            <Link to="/writers" className={linkClass('/writers')}>
              <Users className="h-4 w-4" />
              Writers
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              {onNewPost && (
                <button
                  onClick={onNewPost}
                  className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  <PenSquare className="h-4 w-4" />
                  Write
                </button>
              )}
              <span className="hidden text-sm font-medium text-slate-700 sm:inline">
                @{user.username}
              </span>
              <button
                onClick={handleLogout}
                title="Log out"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}