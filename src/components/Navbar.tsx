export default function Navbar() {
  return (
    <header className="fixed top-0 w-full bg-black/50 backdrop-blur border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <span className="font-bold text-lg">VW<span className="text-blue-500">COL</span></span>
        <a href="https://wa.me/5531987115599" target="_blank"
          className="bg-green-600 px-4 py-2 rounded-xl">
          WhatsApp
        </a>
      </div>
    </header>
  )
}