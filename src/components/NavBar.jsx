import React from "react";
import Logo from "./Logo";
import Menu from "./Menu";

const NavBar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b-3 border-amber-400 shadow-[0_6px_30px_-2px_rgba(245,158,11,0.65)]">
      <div className="max-w-7xl mx-auto px-2 py-3 flex items-center justify-between">
        <Logo />
        <Menu />
      </div>
    </header>
  );
};

export default NavBar;
