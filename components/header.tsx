import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex items-center justify-center px-6 py-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition cursor-pointer translate-x-5">
          <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-xl">🍴</span>
          </div>
          <span className="text-xl font-semibold">CravePoint</span>
        </Link>
      </div>
    </header>
  );
}
