import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <Link href="/" className="text-xl font-bold">
        GyanGanga
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-6 items-center">
        <Link href="/about" className="hover:underline">
          About
        </Link>

        <Link href="/books" className="hover:underline">
          Books
        </Link>

        <Link href="/exchange" className="hover:underline">
          Exchange
        </Link>

        <Link href="/contact" className="hover:underline">
          Contact
        </Link>

        {/* Auth Buttons */}
        <Link
          href="/login"
          className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200"
        >
          Login
        </Link>

        <Link
          href="/signup"
          className="border border-white px-3 py-1 rounded hover:bg-blue-700"
        >
          Signup
        </Link>
      </div>
    </nav>
  );
}


