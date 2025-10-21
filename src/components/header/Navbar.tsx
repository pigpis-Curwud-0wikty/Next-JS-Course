"use client";

import Link from "next/link";
import React, { useState } from "react";
import { GrTechnology } from "react-icons/gr";
import module from "./header.module.css";
import { AiOutlineMenu } from "react-icons/ai";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <nav className={module.navbar}>
      <div>
        <Link href="/" className={module.logo}>
          CLOUD
          <GrTechnology />
          HOSTING
        </Link>
        <div className={module.menu}>
          {toggle ? (
            <IoMdClose onClick={() => setToggle(false)} />
          ) : (
            <AiOutlineMenu onClick={() => setToggle(true)} />
          )}
        </div>
      </div>
      <div
        className={module.navlinksWrapper}
        style={{
          clipPath: (toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)") || "",
        }}
      >
        <ul className={module.navlinks}>
          <Link
            onClick={() => setToggle(false)}
            className={module.navlink}
            href={"/"}
          >
            Home
          </Link>
          <Link
            onClick={() => setToggle(false)}
            className={module.navlink}
            href={"/articles"}
          >
            Articles
          </Link>
          <Link
            onClick={() => setToggle(false)}
            className={module.navlink}
            href={"/about"}
          >
            About
          </Link>
          <Link
            onClick={() => setToggle(false)}
            className={module.navlink}
            href={"/admin"}
          >
            Admin Dashboard
          </Link>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
