export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-500">
          Sasta<span className="text-blue-800">Shoppe</span>
        </h1>

        <nav className="space-x-6 hidden md:block">
          <a href="#" className="hover:text-orange-500">Home</a>
          <a href="#" className="hover:text-orange-500">Shop</a>
          <a href="#" className="hover:text-orange-500">Deals</a>
          <a href="#" className="hover:text-orange-500">Login</a>
        </nav>
      </div>
    </header>
  );
}
