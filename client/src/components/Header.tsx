import { Link } from "wouter";

export default function Header() {
  return (
    <header className="bg-blue-900 text-white border-b-4 border-red-600">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-blue-900 font-bold text-sm">DHS</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">EstAmerica.org</h1>
                <p className="text-sm text-blue-200">Electronic System for Travel Authorization</p>
              </div>
            </Link>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-blue-200 transition-colors">
              Home
            </Link>
            <Link href="/status" className="hover:text-blue-200 transition-colors">
              Check Status
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}