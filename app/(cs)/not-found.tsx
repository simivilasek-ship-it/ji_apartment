import Link from "next/link";
import { ctaPrimary } from "@/lib/content";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 py-10 text-center">
      <div className="text-[clamp(6rem,20vw,12rem)] leading-none font-bold text-[rgba(168,131,79,0.14)]">
        404
      </div>
      <h1 className="mt-2 mb-4 text-[clamp(1.5rem,4vw,2.2rem)]">Tady nic není</h1>
      <p className="mb-9 max-w-[400px] text-[15px] text-mid">
        Stránka neexistuje nebo se přesunula. Zkuste úvodní stránku JI APARTMENT.
      </p>
      <Link href="/" className={ctaPrimary}>
        Na úvod
      </Link>
    </div>
  );
}
