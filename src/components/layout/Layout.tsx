import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <header className="bg-white shadow">
        <nav
          className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-8"
          aria-label="Main navigation"
        >
          <Link to="/" className="text-xl font-bold">
            ShowSpotter
          </Link>
          <ul className="flex gap-4">
            <li>
              <Link to="/" className="hover:text-blue-600">
                Search
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="hover:text-blue-600">
                Favorites
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
