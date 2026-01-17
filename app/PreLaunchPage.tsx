export default function PreLaunchPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white max-w-xl w-full rounded-xl shadow-lg p-8 text-center">

        {/* Logo / Brand */}
        <h1 className="text-4xl font-bold">
          <span className="text-orange-500">Sasta</span>
          <span className="text-blue-900">Shoppe</span>
        </h1>

        {/* Tagline */}
        <p className="mt-2 text-gray-600 text-lg">
          Shop More, Spend Less
        </p>

        {/* Divider */}
        <div className="w-16 h-1 bg-orange-500 mx-auto my-6 rounded"></div>

        {/* Coming Soon Text */}
        <h2 className="text-2xl font-semibold text-gray-800">
          🚀 We’re Launching Soon!
        </h2>

        <p className="mt-3 text-gray-600">
          Get ready for the best deals on daily-use products at
          <span className="font-semibold"> sasta prices</span>.
        </p>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 mt-6 text-sm text-gray-700">
          <div className="bg-gray-50 p-3 rounded">💸 Lowest Prices</div>
          <div className="bg-gray-50 p-3 rounded">🚚 Fast Delivery</div>
          <div className="bg-gray-50 p-3 rounded">💰 Cash on Delivery</div>
          <div className="bg-gray-50 p-3 rounded">🔒 Secure Payments</div>
        </div>

        {/* CTA */}
        <p className="mt-6 text-sm text-gray-500">
          Stay tuned — something amazing is coming 👀
        </p>

        {/* Footer */}
        <p className="mt-6 text-xs text-gray-400">
          © {new Date().getFullYear()} SastaShoppe.com
        </p>
      </div>
    </main>
  );
}
