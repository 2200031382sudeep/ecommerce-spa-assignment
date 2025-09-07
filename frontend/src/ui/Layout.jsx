import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";

export default function Layout() {
  const { user, logout } = useAuth();
  const loc = useLocation();
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/items" className="text-xl font-bold text-blue-600">Shoply</Link>
          <nav className="flex items-center gap-4">
            <Link to="/items" className={`hover:underline ${loc.pathname==="/items"?"text-blue-600":""}`}>Products</Link>
            <Link to="/cart" className={`hover:underline ${loc.pathname==="/cart"?"text-blue-600":""}`}>Cart</Link>
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">Hi, {user.name}</span>
                <button onClick={logout} className="btn btn-primary">Logout</button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="btn">Login</Link>
                <Link to="/signup" className="btn btn-primary">Sign up</Link>
              </div>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Shoply</footer>
    </div>
  );
}
