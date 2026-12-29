import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>Product Catalog</h1>

      <nav>
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">About</a>
      </nav>
    </header>
  );
}

export default Header;