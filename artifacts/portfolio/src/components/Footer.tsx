export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-gray-900">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-white font-black text-lg">AJ.</span>
          <span className="text-gray-700 text-xs font-mono">Ashlin John J</span>
        </div>
        <p className="text-xs text-gray-700 font-mono">
          © 2025 — Chennai, India
        </p>
        <div className="flex items-center gap-6">
          {["LinkedIn", "LeetCode", "Behance"].map((name) => (
            <a key={name} href="#" className="text-xs text-gray-700 hover:text-gray-400 transition-colors font-mono">
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
