function Navbar({ cartCount }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0f1410]/95 backdrop-blur-md border-b border-green-900 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <h2 className="text-4xl font-extrabold text-white tracking-wide cursor-pointer">
          🏹 Archery Shop
        </h2>

        {/* Menu */}
        <ul className="hidden md:flex gap-10 text-xl text-gray-300 font-semibold">
          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            Home
          </li>

          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            Shop
          </li>

          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            About
          </li>

          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            Contact
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <span className="text-yellow-400 text-xl font-bold">
            🛒 Cart ({cartCount})
          </span>

          <button className="bg-yellow-500 text-black px-6 py-3 rounded-full text-lg font-bold hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
            Shop Now
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;