import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="container mx-auto flex items-center justify-between p-4">

        <Link
          href="/"
          className="text-2xl font-bold"
        >
          FINTECH
        </Link>

        <nav>
          <Link
            href="/dashboard/login"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Login Administrativo
          </Link>
        </nav>

      </div>
    </header>
  );
}