import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { getCategories, getProducts } from "../api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true); setError("");
    try { const [items, cats] = await Promise.all([getProducts(), getCategories()]); setProducts(items); setCategories(cats); }
    catch (e) { setError(e.message || "Something went wrong."); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const shown = useMemo(() => {
    let result = products.filter(p => (category === "all" || p.category === category) && p.title.toLowerCase().includes(search.toLowerCase()));
    if (sort === "low") result = [...result].sort((a,b) => a.price-b.price);
    if (sort === "high") result = [...result].sort((a,b) => b.price-a.price);
    return result;
  }, [products, category, search, sort]);

  return <main>
    <section className="hero"><div><p className="eyebrow">THE EVERYDAY EDIT</p><h1>Good finds.<br/><em>Great feeling.</em></h1><p className="hero-copy">Thoughtfully picked essentials and standout pieces, all in one place.</p><a className="hero-button" href="#catalog">Explore collection ↓</a></div><div className="hero-art"><div className="sun"></div><div className="hero-caption">A little something<br/>for every day.</div><span className="art-tag">NEW SEASON · 2026</span></div></section>
    <section className="catalog" id="catalog"><div className="section-heading"><div><p className="eyebrow">FIND YOUR NEXT FAVORITE</p><h2>Shop the collection</h2></div><span className="product-count">{products.length} products</span></div>
      <div className="filters"><label className="searchbox">⌕ <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..."/></label>
      <select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter category"><option value="all">All categories</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select>
      <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></div>
      {loading && <div className="state"><div className="spinner"></div><p>Gathering good things for you…</p></div>}
      {error && <div className="state error"><h3>Oops, something went wrong</h3><p>{error}</p><button onClick={load}>Try again</button></div>}
      {!loading && !error && shown.length===0 && <div className="state"><h3>No matching products</h3><p>Try another search or category.</p></div>}
      {!loading && !error && <div className="product-grid">{shown.map(p=><ProductCard key={p.id} product={p}/>)}</div>}
    </section>
  </main>;
}