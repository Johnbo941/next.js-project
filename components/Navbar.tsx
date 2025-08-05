'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname(); // get current route

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <ul className="flex justify-center gap-6">
        <li>
          <Link href="/" className={pathname === '/' ? 'font-bold underline' : ''}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/projects" className={pathname === '/projects' ? 'font-bold underline' : ''}>
            Projects
          </Link>
        </li>
        <li>
          <Link href="/contact" className={pathname === '/contact' ? 'font-bold underline' : ''}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
