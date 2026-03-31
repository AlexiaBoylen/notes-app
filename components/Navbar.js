import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link> |{" "}
      <Link href="/notes">Notes</Link> |{" "}
      <Link href="/about">About</Link>
    </nav>
  );
}