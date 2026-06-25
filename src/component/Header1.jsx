import { Link } from "react-router-dom";
import "./Header1.css";

function Header1() {
  return (
    <nav className="Header">
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
      <Link to="/about">About</Link> 
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Header1;