import Link from "next/link";
import "../app/globals.css";

export default function Navigation() {
  return (
    <header className="bg-black flex justify-between items-center text-white px-10 py-5 flex-wrap">
      <div className="text-lg text-center sm:text-lg font-bold">
        <Link href="/">Logo</Link>
      </div>
      <nav className="">
        <ul className="flex justify-between items-center gap-5 text-md sm:text-lg">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/clientproducts">Client Products</Link>
          </li>
          <li>
            <Link href="/serverproducts">Server Products</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
