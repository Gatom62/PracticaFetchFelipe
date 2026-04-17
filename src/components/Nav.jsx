import React from "react";

import { Link } from "react-router";

export const Nav = () => {
  return (
    <nav className="flex items-center justify-between border-b border-slate-200 px-4 py-4 bg-gradient-to-r from-blue-500 to-blue-900 text-while">
      <h2 className="m-0 text-lg font-semibold text-white">React Fetching</h2>
      <div className="flex items-center gap-4 text-sm">
        <Link to="/" className="hover:underline text-white">
          Inicio
        </Link>
        <Link to="/dragon" className="hover:underline text-white">
          DragonBall
        </Link>
        <Link to="/rickandmorty" className="hover:underline text-white">
          Rick and Morty
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
