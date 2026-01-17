const features = [
  { title: "Sasta Prices", desc: "Best prices guaranteed" },
  { title: "Fast Delivery", desc: "Quick & safe shipping" },
  { title: "Cash on Delivery", desc: "Pay when you receive" },
  { title: "Easy Returns", desc: "Hassle-free returns" },
];

export default function Features() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h3 className="text-3xl font-bold mb-10">Why Choose SastaShoppe?</h3>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="p-6 border rounded-lg hover:shadow">
              <h4 className="font-semibold text-lg text-blue-800">{f.title}</h4>
              <p className="text-gray-600 mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
