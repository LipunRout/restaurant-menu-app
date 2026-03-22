import React, { useState } from "react";
import { useCart } from "../../context/CartContext.jsx";

const OrderReview = () => {
  const {
    checkoutStep, setCheckoutStep,
    cartItems, subtotal, tax, total,
    orderType, tableNo, clearCart
  } = useCart();

  const [placing, setPlacing] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const orderId = Math.random().toString(36).substring(2, 8).toUpperCase();

  if (checkoutStep !== "review" && checkoutStep !== "confirmed") return null;

  const handleConfirm = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setConfirmed(true);
      setCheckoutStep("confirmed");
    }, 2000);
  };

  if (confirmed || checkoutStep === "confirmed") {
    return (
      <>
        <style>{`
          .confirmed-overlay {
            position: fixed; inset: 0; z-index: 2000;
            background: rgba(0,0,0,.7); backdrop-filter: blur(8px);
            display: flex; align-items: center; justify-content: center;
            padding: 1rem;
          }
          .confirmed-box {
            width: min(420px, 100%);
            background: var(--card-bg);
            border: 1px solid var(--border); border-radius: 24px;
            padding: 2.5rem 2rem; text-align: center;
            animation: confPop .5s cubic-bezier(.34,1.56,.64,1);
            box-shadow: 0 24px 60px rgba(0,0,0,.5);
          }
          @keyframes confPop {
            from { transform: scale(.7) translateY(30px); opacity: 0; }
            to   { transform: scale(1) translateY(0);     opacity: 1; }
          }
          .conf-ring {
            width: 90px; height: 90px; border-radius: 50%;
            background: linear-gradient(135deg, rgba(34,197,94,.2), rgba(34,197,94,.05));
            border: 2px solid rgba(34,197,94,.4);
            display: flex; align-items: center; justify-content: center;
            margin: 0 auto 1.5rem; font-size: 2.5rem;
            animation: ringPulse 2s ease-in-out infinite;
          }
          @keyframes ringPulse {
            0%,100% { box-shadow: 0 0 0 0 rgba(34,197,94,.3); }
            50% { box-shadow: 0 0 0 14px rgba(34,197,94,0); }
          }
          .conf-title {
            font-family: 'Playfair Display', serif;
            font-size: 1.6rem; font-weight: 900; color: var(--text); margin-bottom: 6px;
          }
          .conf-sub {
            font-family: 'DM Sans', sans-serif; font-size: .85rem;
            color: var(--muted); margin-bottom: 1.5rem; line-height: 1.5;
          }
          .conf-details {
            display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
            margin-bottom: 1.8rem;
          }
          .conf-detail {
            padding: 12px; border-radius: 12px;
            background: var(--item-bg); border: 1px solid var(--border);
          }
          .cd-label {
            font-family: 'DM Sans', sans-serif; font-size: .65rem;
            text-transform: uppercase; letter-spacing: .08em; color: var(--muted); margin-bottom: 4px;
          }
          .cd-value {
            font-family: 'Playfair Display', serif; font-size: .95rem;
            font-weight: 700; color: var(--text);
          }
          .cd-value.accent { color: var(--accent); }
          .conf-done {
            width: 100%; padding: 13px; border-radius: 14px; border: none;
            background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff;
            font-family: 'DM Sans', sans-serif; font-size: .9rem; font-weight: 700;
            cursor: pointer; transition: all .3s; outline: none;
            box-shadow: 0 4px 20px rgba(245,158,11,.3);
          }
          .conf-done:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(245,158,11,.4); }
        `}</style>
        <div className="confirmed-overlay">
          <div className="confirmed-box">
            <div className="conf-ring">✅</div>
            <div className="conf-title">Order Placed!</div>
            <div className="conf-sub">
              Your order has been received and our kitchen is already on it.<br />
              Sit back and let us serve you! 🍽️
            </div>
            <div className="conf-details">
              <div className="conf-detail">
                <div className="cd-label">Order ID</div>
                <div className="cd-value accent">#{orderId}</div>
              </div>
              <div className="conf-detail">
                <div className="cd-label">Order Type</div>
                <div className="cd-value">{orderType === "dinein" ? "🪑 Dine In" : "🥡 Take Away"}</div>
              </div>
              {orderType === "dinein" && tableNo && (
                <div className="conf-detail">
                  <div className="cd-label">Table</div>
                  <div className="cd-value">{tableNo}</div>
                </div>
              )}
              <div className="conf-detail">
                <div className="cd-label">Total Paid</div>
                <div className="cd-value accent">₹{total}</div>
              </div>
              <div className="conf-detail" style={{ gridColumn: "1 / -1" }}>
                <div className="cd-label">Est. Time</div>
                <div className="cd-value">{orderType === "dinein" ? "25–35 mins" : "20–30 mins"}</div>
              </div>
            </div>
            <button className="conf-done" onClick={clearCart}>Back to Menu</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        .review-overlay {
          position: fixed; inset: 0; z-index: 2000;
          background: rgba(0,0,0,.6); backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          padding: 1rem; animation: fadeIn .25s ease;
        }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }

        .review-modal {
          width: min(500px, 100%); max-height: 90vh;
          background: var(--card-bg); border: 1px solid var(--border);
          border-radius: 24px; overflow: hidden; display: flex; flex-direction: column;
          animation: modalPop .4s cubic-bezier(.34,1.56,.64,1);
          box-shadow: 0 24px 60px rgba(0,0,0,.5);
        }
        @keyframes modalPop {
          from { transform: scale(.85) translateY(20px); opacity: 0; }
          to   { transform: scale(1) translateY(0);      opacity: 1; }
        }

        .rv-header {
          padding: 1.5rem 1.8rem 1.2rem; border-bottom: 1px solid var(--border); flex-shrink: 0;
        }
        .rv-back {
          background: none; border: none; cursor: pointer;
          color: var(--muted); font-size: .8rem; padding: 0; margin-bottom: 10px;
          display: flex; align-items: center; gap: 5px;
          font-family: 'DM Sans', sans-serif; transition: color .2s; outline: none;
        }
        .rv-back:hover { color: var(--text); }
        .rv-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem; font-weight: 900; color: var(--text);
        }
        .rv-title em {
          font-style: italic;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        /* Order type badge */
        .rv-type-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 16px; border-radius: 50px; margin-top: 10px;
          font-family: 'DM Sans', sans-serif; font-size: .8rem; font-weight: 600;
          background: linear-gradient(135deg, rgba(245,158,11,.15), rgba(239,68,68,.1));
          border: 1px solid rgba(245,158,11,.35); color: var(--accent);
        }

        .rv-body { flex: 1; overflow-y: auto; padding: 1.2rem 1.8rem; }
        .rv-body::-webkit-scrollbar { width: 4px; }
        .rv-body::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

        .rv-section-title {
          font-family: 'Playfair Display', serif; font-size: .9rem;
          font-weight: 700; color: var(--text); margin-bottom: 10px;
          display: flex; align-items: center; gap: 6px;
        }

        /* Items list */
        .rv-items { display: flex; flex-direction: column; gap: 8px; margin-bottom: 1.2rem; }
        .rv-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px; border-radius: 12px;
          background: var(--item-bg); border: 1px solid var(--border);
        }
        .rv-item-img { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; flex-shrink: 0; }
        .rv-item-name {
          flex: 1; font-family: 'DM Sans', sans-serif; font-size: .83rem;
          font-weight: 500; color: var(--text);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .rv-item-qty {
          font-family: 'DM Sans', sans-serif; font-size: .75rem;
          color: var(--muted); background: var(--count-bg);
          padding: 2px 8px; border-radius: 50px; flex-shrink: 0;
        }
        .rv-item-price {
          font-family: 'Cormorant Garamond', serif; font-size: .95rem;
          font-weight: 700; color: var(--accent); flex-shrink: 0;
        }

        /* Bill */
        .rv-bill {
          padding: 1rem; border-radius: 14px;
          background: var(--item-bg); border: 1px solid var(--border); margin-bottom: 1.2rem;
        }
        .rv-bill-row {
          display: flex; justify-content: space-between; padding: 5px 0;
          font-family: 'DM Sans', sans-serif; font-size: .82rem; color: var(--muted);
        }
        .rv-bill-row.total {
          border-top: 1px solid var(--border); margin-top: 6px; padding-top: 10px;
          font-family: 'Playfair Display', serif; font-size: 1rem;
          font-weight: 700; color: var(--text);
        }
        .rv-bill-row.total span:last-child { color: var(--accent); }

        /* Footer */
        .rv-footer { padding: 1rem 1.8rem; border-top: 1px solid var(--border); flex-shrink: 0; }
        .rv-confirm {
          width: 100%; padding: 15px; border-radius: 14px; border: none;
          background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff;
          font-family: 'DM Sans', sans-serif; font-size: .95rem; font-weight: 700;
          cursor: pointer; letter-spacing: .04em; outline: none;
          transition: all .3s cubic-bezier(.34,1.56,.64,1);
          box-shadow: 0 4px 20px rgba(245,158,11,.3);
          display: flex; align-items: center; justify-content: center; gap: 10px;
        }
        .rv-confirm:hover:not(:disabled) {
          transform: translateY(-2px); box-shadow: 0 8px 28px rgba(245,158,11,.45);
        }
        .rv-confirm:disabled { opacity: .7; cursor: not-allowed; }
        .spinner {
          width: 18px; height: 18px; border-radius: 50%;
          border: 2.5px solid rgba(255,255,255,.3);
          border-top-color: #fff;
          animation: spin .7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div className="review-overlay">
        <div className="review-modal">
          <div className="rv-header">
            <button className="rv-back" onClick={() => setCheckoutStep("options")}>← Back</button>
            <div className="rv-title">Review Your <em>Order</em></div>
            <div className="rv-type-badge">
              {orderType === "dinein" ? `🪑 Dine In${tableNo ? ` · ${tableNo}` : ""}` : "🥡 Take Away"}
            </div>
          </div>

          <div className="rv-body">
            <div className="rv-section-title">🍽️ Items Ordered</div>
            <div className="rv-items">
              {cartItems.map(item => (
                <div className="rv-item" key={item.id}>
                  <img className="rv-item-img" src={item.image} alt={item.name}
                    onError={e => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80"} />
                  <span className="rv-item-name">{item.name}</span>
                  <span className="rv-item-qty">×{item.qty}</span>
                  <span className="rv-item-price">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="rv-section-title">🧾 Bill Summary</div>
            <div className="rv-bill">
              <div className="rv-bill-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="rv-bill-row"><span>GST (5%)</span><span>₹{tax}</span></div>
              <div className="rv-bill-row total"><span>Grand Total</span><span>₹{total}</span></div>
            </div>
          </div>

          <div className="rv-footer">
            <button className="rv-confirm" onClick={handleConfirm} disabled={placing}>
              {placing ? (
                <><div className="spinner"></div> Placing Order...</>
              ) : (
                "✓ Confirm & Place Order"
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderReview;