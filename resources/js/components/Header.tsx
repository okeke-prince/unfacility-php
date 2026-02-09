import React, { useState, useCallback, useEffect } from "react";

const links = [
  { href: "#services", label: "Our Services" },
  { href: "#about-us", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e: { key: string; }) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [closeMenu]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#3886E0] shadow">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <img
          src="/assets/logos/un-logo-black.png"
          alt="Logo"
          className="h-14 w-14 object-contain"
          loading="lazy"
        />

        {/* Desktop Menu */}
        <nav className="hidden items-center space-x-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white transition hover:opacity-80"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="relative z-50 flex h-8 w-8 flex-col items-center justify-center space-y-1.5 md:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-white transition ${
              isOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition ${
              isOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute left-0 top-full w-full bg-[#3886E0] transition-all duration-300 ease-in-out md:hidden ${
          isOpen
            ? "max-h-96 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col space-y-2 p-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded p-3 text-white transition hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default React.memo(Header);