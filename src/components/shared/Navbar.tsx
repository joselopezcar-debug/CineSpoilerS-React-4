import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          to="/"
          className="text-xl font-bold"
        >
          CineSpoilerS
        </Link>

        <nav className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
        </nav>
      </div>
    </header>
  );
}