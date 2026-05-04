export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-white font-black text-lg">AJ.</span>
          <span className="text-xs font-mono" style={{ color: "#888888" }}>Ashlin John J</span>
        </div>
        <p className="text-xs font-mono" style={{ color: "#888888" }}>
          © 2025 — Chennai, India
        </p>
        <div className="flex items-center gap-6">
          {["LinkedIn", "LeetCode", "Behance"].map((name) => (
            <a key={name} href="#"
              className="text-xs font-mono transition-colors hover:text-white"
              style={{ color: "#999999" }}>
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
