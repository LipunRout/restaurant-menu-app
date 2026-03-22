import React from "react";
import { useCart } from "../../context/CartContext.jsx";

const CartButton = () => {
  const { totalItems, setIsCartOpen, setCheckoutStep } = useCart();

  const handleOpen = () => {
    setIsCartOpen(true);
    setCheckoutStep("cart");
  };

  return (
    <>
      <style>{`
        .cart-btn {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          border-radius: 50px;
          border: 1px solid var(--accent-border);
          background: transparent;
          color: var(--accent);
          font-family: 'DM Sans', sans-serif;
          font-size: .82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all .3s cubic-bezier(.34,1.56,.64,1);
          outline: none;
          letter-spacing: .03em;
        }
        .cart-btn:hover {
          background: var(--accent);
          color: #fff;
          box-shadow: 0 4px 18px var(--shadow);
          transform: translateY(-2px);
        }
        .cart-icon { font-size: 1rem; transition: transform .3s; }
        .cart-btn:hover .cart-icon { transform: scale(1.2) rotate(-10deg); }
        .cart-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          min-width: 20px;
          height: 20px;
          padding: 0 5px;
          border-radius: 50px;
          background: #ef4444;
          color: #fff;
          font-size: .65rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: badgePop .3s cubic-bezier(.34,1.56,.64,1);
          border: 2px solid var(--bg);
        }
        @keyframes badgePop {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        .cart-label { display: inline; }
        @media(max-width:480px) { .cart-label { display: none; } }
      `}</style>

      <button className="cart-btn" onClick={handleOpen}>
        <span className="cart-icon">🛒</span>
        <span className="cart-label">Cart</span>
        {totalItems > 0 && (
          <span className="cart-badge" key={totalItems}>{totalItems}</span>
        )}
      </button>
    </>
  );
};

export default CartButton;