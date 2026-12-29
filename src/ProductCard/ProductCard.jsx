import "./ProductCard.css";

function ProductCard() {
  return (
    <div className="product-card">
      <img
        src="https://placehold.co/200x150"
        alt="Product"
      />

      <h3>Laptop</h3>
      <p>Powerful laptop</p>
      <p>Price: 5000 DH</p>
    </div>
  );
}

export default ProductCard;