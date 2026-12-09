import { Link } from "react-router"

const Header = () => {
  return (
    <div className="header">
      <div>
        <h1>Foodie</h1>
      </div>
      <div className="nav-link">
        <ul>
          <Link to="/">
          <li>Home</li>
          </Link>
          <Link to="/about">
          <li>About</li>
          </Link>
         <Link to="/contact">
          <li>Contact</li>
         </Link>
        </ul>
      </div>
      <div className="nav-cart">
        <Link to="/cart">
        <p>Cart</p>
        </Link>
        <p>Login</p>
      </div>
    </div>
  )
}

export default Header
