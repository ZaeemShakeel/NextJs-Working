import "../globals.css";
import Link from "next/link";

export default function Admin() {
  return (
    <div className="flex justify-center items-center gap-5 mt-10">
      <h1 className="text-5xl font-bold">Hi This is Admin Page!</h1>
      <Link
        href="/"
        className="bg-black px-20 py-4 text-white font-semibold italic hover:outline border-black hover:bg-white hover:text-black rounded-lg transition-all duration-300 top-20"
      >
        Back to Home
      </Link>
    </div>
  );
}
