import { Link } from 'react-router-dom';

function Navbar(props) {
  return (
    <nav className="navbar">

      <h2 className="logo">🌿 GreenBasket</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/about">About</Link>

        <Link to="/cart">
          Cart ({props.cartCount})
        </Link>
        <Link to="/login">Login</Link>
<Link to="/signup">Sign Up</Link>
      </div>

    </nav>
  );
}

export default Navbar;