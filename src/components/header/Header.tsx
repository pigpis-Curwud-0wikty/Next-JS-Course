import Link from "next/link";
import module from "./header.module.css";
import Navbar from "./Navbar";  

function Header() {
  return (
    <header className={module.header}>
      <Navbar />
      <div className={module.right}>
        <Link className={module.btn} href={"/login"}>
          Login
        </Link>
        <Link className={module.btn} href={"/register"}>
          register
        </Link>
      </div>
    </header>
  );
}

export default Header;
