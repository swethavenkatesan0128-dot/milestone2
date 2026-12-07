import * as React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Navbar() {
  const { count } = useCart();
  return <header className="navbar"><div className="nav-inner">
    <Link className="brand" to="/">shop<span>ly.</span></Link>
    <nav><NavLink to="/">Discover</NavLink><NavLink className="cart-link" to="/cart">Cart <b>{count}</b></NavLink></nav>
  </div></header>;
}