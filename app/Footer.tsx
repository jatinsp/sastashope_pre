
export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-6">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p>© {new Date().getFullYear()} SastaShoppe.com</p>
        <p className="text-sm mt-1">Shop More, Spend Less</p>
      </div>
    </footer>
  );
}
