"use client";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  console.log(pathname);

  return pathname === "/" ? (
    <header className="bg-sky-600 h-9">forside header</header>
  ) : (
    <header>
      {" "}
      <h1 className="bg-blue-950">der ændering til header </h1>
    </header>
  );
}
