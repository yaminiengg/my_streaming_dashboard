"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-black/50 backdrop-blur fixed top-0 z-50 p-4 flex items-center justify-between">
      <Link href="/" className="text-red-500 font-bold text-2xl">
        StoryBit
      </Link>

      <nav className="flex gap-6 text-white">
        <Link href="/">Home</Link>
        <Link href="/movies">Movies</Link>
      </nav>
    </header>
  );
}
