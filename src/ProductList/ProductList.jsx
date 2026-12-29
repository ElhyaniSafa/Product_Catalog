import ProductCard from "../ProductCard/ProductCard";
import "./ProductList.css";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 5000,
      description: "Powerful laptop for work and study",
      image: "https://placehold.co/200x150?text=Laptop"
    },
    {
      id: 2,
      name: "Smartphone",
      price: 2500,
      description: "Modern smartphone with great features",
      image: "https://placehold.co/200x150?text=Phone"
    },
    {
      id: 3,
      name: "Headphones",
      price: 300,
      description: "Wireless headphones with clear sound",
      image: "https://placehold.co/200x150?text=Headphones"
    },
    {
      id: 4,
      name: "Keyboard",
      price: 200,
      description: "Comfortable keyboard for daily use",
      image: "https://placehold.co/200x150?text=Keyboard"
    }
  ];

  return (
    <section className="product-list">
      <h2>Our Products</h2>

      <div className="products-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;