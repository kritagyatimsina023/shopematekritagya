import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import Logo from "../assets/logo.png";

const Header = () => {
  return (
    <header>
      <Link to="/" className="logo">
        <img src={Logo} alt="ShopMate logo" />
        <span>Shopping Cart</span>
      </Link>
      <nav className="navigation">
        <NavLink to="/" className="link" end>
          Home
        </NavLink>
        <NavLink to="/cart" className="link">
          Cart
        </NavLink>
      </nav>
      <Link to="/cart" className="items">
        <span>Card :2</span>
      </Link>
    </header>
  );
};

export default Header;
