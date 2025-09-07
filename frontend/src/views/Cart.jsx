import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../state/auth.jsx";

export default function Cart() {
  const { API_BASE, token } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);

  const headers = { Authorization: `Bearer ${token}` };

  const load = async () => {
    setLoading(true);
    const { data } = await axios.get(`${API_BASE}/api/cart`, { headers });
    setCart(data);
    setLoading(false);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const updateQty = async (itemId, qty) => {
    const { data } = await axios.patch(`${API_BASE}/api/cart/update`, { itemId, qty }, { headers });
    setCart(data);
  };

  const total = cart.items?.reduce((sum, ci) => sum + ci.item.price * ci.qty, 0) || 0;

  if (loading) return <p>Loading cart...</p>;

  return (
    <div className="card">
      <h1 className="text-xl font-semibold mb-4">Your Cart</h1>
      {cart.items?.length === 0 ? <p>Your cart is empty.</p> : (
        <div className="space-y-4">
          {cart.items.map(ci => (
            <div key={ci.item._id} className="flex items-center gap-4">
              <img src={ci.item.image} alt={ci.item.title} className="h-16 w-16 object-cover rounded-lg" />
              <div className="flex-1">
                <p className="font-medium">{ci.item.title}</p>
                <p className="text-sm text-gray-600">₹{ci.item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn" onClick={()=>updateQty(ci.item._id, ci.qty-1)}>-</button>
                <span>{ci.qty}</span>
                <button className="btn" onClick={()=>updateQty(ci.item._id, ci.qty+1)}>+</button>
              </div>
            </div>
          ))}
          <div className="border-t pt-4 flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-bold text-lg">₹{total}</span>
          </div>
        </div>
      )}
    </div>
  );
}
