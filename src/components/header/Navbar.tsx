import Link from "next/link";
import React from "react";
import { GrTechnology } from "react-icons/gr";
import module from "./header.module.css";

const Navbar = () => {
  return (
    <nav className={module.navbar}>
      <div>
        <Link href="/" className={module.logo}>
          CLOUD
          <GrTechnology />
          HOSTING
        </Link>
      </div>
      <ul className={module.navlinks}>
        <Link className={module.navlink} href={"/"}>
          Home
        </Link>
        <Link className={module.navlink} href={"/articles"}>
          Articles
        </Link>
        <Link className={module.navlink} href={"/about"}>
          About
        </Link>
        <Link className={module.navlink} href={"/admin"}>
          Admin Dashboard
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;
