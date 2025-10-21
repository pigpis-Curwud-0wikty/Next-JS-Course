import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to Next JS</p>
      <div>
        <Link href={"/admin"}>Go to admin page</Link>
        <br />
        <Link href={"/about"}>Go to about page</Link>
        <br />
        <Link href={"/articles"}>Go to articles page</Link>
        <br />
        <Link href={"/login"}>Go to login page</Link>
        <br />
        <Link href={"/register"}>Go to register page</Link>
      </div>
    </div>
  );
}
