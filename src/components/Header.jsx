import Link from "next/link";
import ThemeButton from "./ThemeButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b-2 bg-papel dark:bg-noche">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-3 md:flex-row md:justify-between">
        <Link href="/" className="font-pirata text-3xl">
          One Piece Wiki
        </Link>
        <nav className="flex items-center gap-4 font-bold md:gap-6">
          <Link href="/personajes" className="hover:underline">
            Personajes
          </Link>
          <ThemeButton />
        </nav>
      </div>
    </header>
  );
}