import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../header.css";
import React from "react";
import { fas } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const Navbar = () => {
  return (
    <header id="headerElement" className="flex">
      <div className="logo">
        <FontAwesomeIcon style={{ width: "0.8rem" }} icon={fas.faBagShopping} />
        <span style={{ fontWeight: "bold" }}>AWU</span>
        <p style={{ letterSpacing: 0.5 }}>Shopping</p>
      </div>

      <nav className="links">
        <Link style={{ position: "relative" }} className="cart" href="/cart">
          <FontAwesomeIcon
            style={{ width: "0.8rem" }}
            icon={fas.faCartShopping}
          />
          $0.00
          <span className="products-number">2</span>
        </Link>
        <Link className="sign-in" href="/login">
          <FontAwesomeIcon
            style={{ width: "0.8rem" }}
            icon={fas.faRightToBracket}
          />
          Sign in
        </Link>
        <Link className="register" href="/register">
          <FontAwesomeIcon style={{ width: "0.8rem" }} icon={fas.faUserPlus} />
          Register
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
