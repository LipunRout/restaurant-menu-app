import React from "react";
import { useCart } from "../../context/CartContext.jsx";

const CartSidebar = () => {
  const {
    cartItems, removeFromCart, updateQty,
    isCartOpen, setIsCartOpen,
    checkoutStep, setCheckoutStep,
    subtotal, tax, total, totalItems
  } = useCart();

  if (!isCartOpen) return null;

  const isCart = checkoutStep === "cart";

  return (
    <>
      <style>{`
        .cart-overlay {
          position: fixed; inset: 0; z-index: 2000;
          background: rgba(0,0,0,.55);
          backdrop-filter: blur(4px);
          animation: fadeIn .25s ease;
        }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }

        .cart-sidebar {
          position: fixed; top: 0; right: 0; bottom: 0;
          width: min(420px, 100vw);
          z-index: 2001;
          background: var(--card-bg);
          border-left: 1px solid var(--border);
          display: flex; flex-direction: column;
          animation: slideInRight .35s cubic-bezier(.34,1.56,.64,1);
          box-shadow: -8px 0 40px rgba(0,0,0,.4);
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }

        /* HEADER */
        .cs-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.4rem 1.5rem;
          border-bottom: 1px solid var(--border);
          flex-shrink: 0;
        }
        .cs-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem; font-weight: 800; color: var(--text);
          display: flex; align-items: center; gap: 10px;
        }
        .cs-count {
          padding: 2px 10px; border-radius: 50px;
          background: rgba(245,158,11,.15); border: 1px solid rgba(245,158,11,.3);
          font-size: .72rem; font-weight: 700; color: var(--accent);
          font-family: 'DM Sans', sans-serif;
        }
        .cs-close {
          width: 34px; height: 34px; border-radius: 50%;
          border: 1px solid var(--border); background: transparent;
          color: var(--muted); font-size: 1rem; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all .3s; outline: none;
        }
        .cs-close:hover { background: var(--item-bg); color: var(--text); transform: rotate(90deg); }

        /* STEPS */
        .cs-steps {
          display: flex; padding: .9rem 1.5rem; gap: 0;
          border-bottom: 1px solid var(--border); flex-shrink: 0;
        }
        .cs-step {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; gap: 4px; position: relative;
        }
        .cs-step:not(:last-child)::after {
          content: '';
          position: absolute; top: 12px; left: 60%; width: 80%;
          height: 1px; background: var(--border);
        }
        .cs-step.done::after { background: var(--accent); }
        .step-dot {
          width: 24px; height: 24px; border-radius: 50%;
          border: 2px solid var(--border); background: var(--item-bg);
          display: flex; align-items: center; justify-content: center;
          font-size: .65rem; font-weight: 700; color: var(--muted);
          font-family: 'DM Sans', sans-serif; transition: all .3s;
          position: relative; z-index: 1;
        }
        .cs-step.active .step-dot {
          border-color: var(--accent); background: var(--accent); color: #fff;
          box-shadow: 0 0 0 4px rgba(245,158,11,.15);
        }
        .cs-step.done .step-dot {
          border-color: #22c55e; background: #22c55e; color: #fff;
        }
        .step-label {
          font-family: 'DM Sans', sans-serif; font-size: .62rem;
          font-weight: 500; color: var(--muted); letter-spacing: .04em;
          text-transform: uppercase;
        }
        .cs-step.active .step-label { color: var(--accent); }
        .cs-step.done .step-label { color: #22c55e; }

        /* BODY */
        .cs-body { flex: 1; overflow-y: auto; padding: 1rem 1.5rem; }
        .cs-body::-webkit-scrollbar { width: 4px; }
        .cs-body::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

        /* EMPTY */
        .cs-empty {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          height: 100%; gap: 12px; color: var(--muted);
          font-family: 'Cormorant Garamond', serif;
          font-style: italic; font-size: 1.1rem; text-align: center;
        }
        .cs-empty span { font-size: 2.5rem; }

        /* CART ITEM */
        .cart-item {
          display: flex; gap: 12px; padding: 12px;
          border-radius: 14px; background: var(--item-bg);
          border: 1px solid var(--border); margin-bottom: 10px;
          transition: all .3s; animation: itemIn .3s ease;
        }
        @keyframes itemIn { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
        .cart-item:hover { border-color: var(--accent-border); }
        .ci-img {
          width: 64px; height: 64px; border-radius: 10px;
          object-fit: cover; flex-shrink: 0;
        }
        .ci-info { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
        .ci-name {
          font-family: 'Playfair Display', serif; font-size: .88rem;
          font-weight: 700; color: var(--text);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .ci-type {
          display: flex; align-items: center; gap: 4px;
          font-size: .68rem; color: var(--muted); font-family: 'DM Sans', sans-serif;
        }
        .ci-dot { width: 7px; height: 7px; border-radius: 50%; }
        .ci-veg { background: #22c55e; }
        .ci-nveg { background: #ef4444; }
        .ci-footer { display: flex; align-items: center; justify-content: space-between; margin-top: auto; }
        .ci-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem; font-weight: 700; color: var(--accent);
        }
        .ci-qty {
          display: flex; align-items: center; gap: 8px;
        }
        .qty-btn {
          width: 26px; height: 26px; border-radius: 50%;
          border: 1px solid var(--accent-border);
          background: transparent; color: var(--accent);
          font-size: .9rem; cursor: pointer; display: flex;
          align-items: center; justify-content: center;
          transition: all .25s; outline: none; line-height: 1;
        }
        .qty-btn:hover { background: var(--accent); color: #fff; transform: scale(1.1); }
        .qty-num {
          font-family: 'DM Sans', sans-serif; font-size: .85rem;
          font-weight: 600; color: var(--text); min-width: 18px; text-align: center;
        }
        .ci-remove {
          background: none; border: none; cursor: pointer;
          color: var(--muted); font-size: .8rem; padding: 4px;
          border-radius: 6px; transition: all .2s; outline: none;
          align-self: flex-start;
        }
        .ci-remove:hover { color: #ef4444; background: rgba(239,68,68,.1); }

        /* BILL */
        .cs-bill {
          margin-top: 1rem; padding: 1rem;
          border-radius: 14px; background: var(--item-bg);
          border: 1px solid var(--border);
        }
        .bill-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 5px 0; font-family: 'DM Sans', sans-serif;
          font-size: .82rem; color: var(--muted);
        }
        .bill-row.total {
          border-top: 1px solid var(--border); margin-top: 6px;
          padding-top: 10px; font-size: .95rem; font-weight: 700;
          color: var(--text); font-family: 'Playfair Display', serif;
        }
        .bill-row.total span:last-child { color: var(--accent); }
        .bill-tag {
          font-size: .65rem; padding: 2px 7px; border-radius: 4px;
          background: rgba(34,197,94,.1); color: #22c55e;
          border: 1px solid rgba(34,197,94,.2);
        }

        /* FOOTER */
        .cs-footer {
          padding: 1rem 1.5rem; border-top: 1px solid var(--border);
          flex-shrink: 0; display: flex; flex-direction: column; gap: 10px;
        }
        .cs-proceed-btn {
          width: 100%; padding: 14px;
          border-radius: 14px; border: none;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          color: #fff; font-family: 'DM Sans', sans-serif;
          font-size: .92rem; font-weight: 700;
          cursor: pointer; letter-spacing: .04em;
          transition: all .3s cubic-bezier(.34,1.56,.64,1);
          outline: none; display: flex; align-items: center;
          justify-content: center; gap: 8px;
          box-shadow: 0 4px 20px rgba(245,158,11,.3);
        }
        .cs-proceed-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(245,158,11,.45);
        }
        .cs-proceed-btn:disabled {
          opacity: .45; cursor: not-allowed; transform: none;
          box-shadow: none;
        }
        .cs-continue {
          background: none; border: none; cursor: pointer;
          color: var(--muted); font-family: 'DM Sans', sans-serif;
          font-size: .8rem; text-align: center; padding: 4px;
          transition: color .2s; outline: none; text-decoration: underline;
          text-underline-offset: 3px;
        }
        .cs-continue:hover { color: var(--text); }
      `}</style>

      {/* Overlay */}
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />

      {/* Sidebar */}
      <div className="cart-sidebar">
        {/* Header */}
        <div className="cs-header">
          <div className="cs-title">
            🛒 Your Cart
            {totalItems > 0 && <span className="cs-count">{totalItems} items</span>}
          </div>
          <button className="cs-close" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        {/* Steps */}
        <div className="cs-steps">
          {[
            { key: "cart", label: "Cart", num: 1 },
            { key: "options", label: "Options", num: 2 },
            { key: "review", label: "Review", num: 3 },
          ].map((s, i) => {
            const steps = ["cart", "options", "review", "confirmed"];
            const currentIdx = steps.indexOf(checkoutStep);
            const stepIdx = steps.indexOf(s.key);
            const isDone = currentIdx > stepIdx;
            const isActive = currentIdx === stepIdx;
            return (
              <div key={s.key} className={`cs-step ${isActive ? "active" : ""} ${isDone ? "done" : ""}`}>
                <div className="step-dot">{isDone ? "✓" : s.num}</div>
                <div className="step-label">{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Body */}
        <div className="cs-body">
          {cartItems.length === 0 ? (
            <div className="cs-empty">
              <span>🍽️</span>
              Your cart is empty
              <small style={{ fontSize: ".8rem" }}>Add items from the menu</small>
            </div>
          ) : (
            <>
              {cartItems.map(item => (
                <div className="cart-item" key={item.id}>
                  <img className="ci-img" src={item.image} alt={item.name}
                    onError={e => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80"} />
                  <div className="ci-info">
                    <div className="ci-name">{item.name}</div>
                    <div className="ci-type">
                      <span className={`ci-dot ${item.type === "veg" ? "ci-veg" : "ci-nveg"}`}></span>
                      {item.type === "veg" ? "Veg" : "Non-Veg"}
                    </div>
                    <div className="ci-footer">
                      <div className="ci-price">₹{item.price * item.qty}</div>
                      <div className="ci-qty">
                        <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                        <span className="qty-num">{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.id, +1)}>+</button>
                      </div>
                    </div>
                  </div>
                  <button className="ci-remove" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              ))}

              {/* Bill Summary */}
              <div className="cs-bill">
                <div className="bill-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="bill-row">
                  <span>GST (5%) <span className="bill-tag">incl.</span></span>
                  <span>₹{tax}</span>
                </div>
                <div className="bill-row total">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="cs-footer">
          <button
            className="cs-proceed-btn"
            disabled={cartItems.length === 0}
            onClick={() => setCheckoutStep("options")}
          >
            Proceed to Checkout →
          </button>
          <button className="cs-continue" onClick={() => setIsCartOpen(false)}>
            Continue Browsing
          </button>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;