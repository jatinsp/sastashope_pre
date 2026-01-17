export default function Hero() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Shop More, <span className="text-orange-500">Spend Less</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Discover daily-use products at the lowest prices.  
            Quality items, sasta prices – only on SastaShoppe.
          </p>

          <div className="mt-6">
            <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
              Start Shopping
            </button>
          </div>
        </div>

        <div className="hidden md:block">
          <img src="/hero.png" alt="Cheap shopping" />
        </div>
      </div>
    </section>
  );
}
