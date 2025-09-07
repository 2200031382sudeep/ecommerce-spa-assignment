import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useAuth } from "../state/auth.jsx";

export default function Items() {
  const { API_BASE, token } = useAuth();
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(12);
  const [notice, setNotice] = useState("");

  const categories = useMemo(() => {
    const cs = new Set(items.map(i=>i.category));
    return Array.from(cs);
  }, [items]);

  const load = async () => {
    const params = { q, category, priceMin, priceMax, page, limit };
    const { data } = await axios.get(`${API_BASE}/api/items`, { params });
    setItems(data.items);
    setTotal(data.total);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [q, category, priceMin, priceMax, page]);

  const addToCart = async (itemId) => {
    if (!token) { setNotice("Please login to add items to cart."); return; }
    try {
      await axios.post(`${API_BASE}/api/cart/add`, { itemId, qty: 1 }, { headers: { Authorization: `Bearer ${token}` } });
      setNotice("Added to cart!");
      setTimeout(()=>setNotice(""), 1500);
    } catch (e) { setNotice("Failed to add to cart."); }
  };

  const pages = Math.ceil(total/limit)||1;

  return (
    <div className="grid grid-cols-12 gap-6">
      <aside className="col-span-12 md:col-span-3">
        <div className="card space-y-3">
          <input className="input" placeholder="Search" value={q} onChange={e=>{setPage(1); setQ(e.target.value)}} />
          <select className="input" value={category} onChange={e=>{setPage(1); setCategory(e.target.value)}}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="flex gap-2">
            <input className="input" placeholder="Min" value={priceMin} onChange={e=>{setPage(1); setPriceMin(e.target.value)}} />
            <input className="input" placeholder="Max" value={priceMax} onChange={e=>{setPage(1); setPriceMax(e.target.value)}} />
          </div>
          <button className="btn" onClick={()=>{setQ(""); setCategory(""); setPriceMin(""); setPriceMax(""); setPage(1)}}>Clear filters</button>
        </div>
      </aside>
      <section className="col-span-12 md:col-span-9">
        {notice && <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-700">{notice}</div>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(item => (
            <div className="card flex flex-col" key={item._id}>
              <img src={item.image} alt={item.title} className="h-40 w-full object-cover rounded-xl" />
              <div className="flex-1">
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="font-bold">₹{item.price}</span>
                <button className="btn btn-primary" onClick={()=>addToCart(item._id)}>Add to cart</button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center mt-6 gap-2">
          <button className="btn" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
          <span>Page {page} / {pages}</span>
          <button className="btn" disabled={page>=pages} onClick={()=>setPage(p=>p+1)}>Next</button>
        </div>
      </section>
    </div>
  );
}
