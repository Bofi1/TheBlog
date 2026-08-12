import Link from "next/link";
import { Galindo } from "next/font/google";

const galindo = Galindo({
  weight: "400",
  subsets: ["latin"],
});

export default function Header() {
  return (
    <header className="w-full p-5 bg-white mb-3">
      <Link href={"/"}>
        <h1
          className={`text-black md:text-4xl sm:text-3xl text-xl cursor-pointer ${galindo.className}`}
        >
          TheBlog.
        </h1>
      </Link>
    </header>
  );
}
