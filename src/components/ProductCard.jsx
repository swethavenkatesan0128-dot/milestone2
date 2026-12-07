import * as React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image"><img src={product.image} alt={product.title}/></Link>
    <div className="product-info"><p className="category">{product.category}</p>
      <Link className="product-title" to={`/product/${product.id}`}>{product.title}</Link>
      <div className="rating">★ {product.rating?.rate ?? "—"} <span>({product.rating?.count ?? 0})</span></div>
      <div className="card-bottom"><strong>${product.price.toFixed(2)}</strong><button onClick={() => addToCart(product)}>Add to cart +</button></div>
    </div>
  </article>;
}