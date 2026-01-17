export default function TrendingProducts() {
  return (
    <section className="bg-gray-100 py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-3xl font-bold mb-8">Trending Deals</h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => (
            <div key={i} className="bg-white p-4 rounded-lg shadow">
              <img src="/product.png" className="h-40 mx-auto" />
              <h4 className="mt-3 font-semibold">Product Name</h4>
              <p className="text-orange-500 font-bold">₹199</p>
              <button className="mt-3 w-full bg-blue-800 text-white py-2 rounded">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
