import * as React from "react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api";
import { useCart } from "../context/CartContext";
export default function ProductDetails() {
  const { id } = useParams(); const [product,setProduct]=useState(null); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
  const { addToCart }=useCart();
  useEffect(()=>{let active=true;setLoading(true);getProduct(id).then(p=>{if(active)setProduct(p)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[id]);
  if(loading)return <div className="state"><div className="spinner"></div><p>Loading product…</p></div>;
  if(error||!product)return <div className="state"><h2>Product unavailable</h2><p>{error||"We couldn't find that product."}</p><Link to="/">Back to shop</Link></div>;
  return <main className="detail-page"><Link to="/" className="back-link">← Back to collection</Link><div className="detail-card"><div className="detail-image"><img src={product.image} alt={product.title}/></div><div className="detail-copy"><p className="category">{product.category}</p><h1>{product.title}</h1><div className="rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div><p className="description">{product.description}</p><div className="detail-price">${product.price.toFixed(2)}</div><button className="primary-btn" onClick={()=>addToCart(product)}>Add to cart — ${product.price.toFixed(2)}</button><p className="shipping-note">✓ Easy everyday shopping · Secure checkout experience</p></div></div></main>;
}