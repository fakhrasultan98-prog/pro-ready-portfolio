import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        backgroundColor: "rgba(255,255,255,0.9)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}
