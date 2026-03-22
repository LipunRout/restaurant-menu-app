import React, { useState } from "react";
import { useCart } from "../../context/CartContext.jsx";

const MenuItem = ({ item }) => {
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <style>{`
        .menu-item {
          display: flex;
          gap: 14px;
          padding: 14px;
          border-radius: 16px;
          background: var(--item-bg);
          border: 1px solid var(--border);
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: itemFadeIn 0.4s ease forwards;
          position: relative;
          overflow: hidden;
        }

        .menu-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--item-hover-glow), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .menu-item:hover::before { opacity: 1; }

        .menu-item:hover {
          transform: translateY(-3px);
          border-color: var(--accent-border);
          box-shadow: 0 8px 30px var(--item-shadow);
        }

        @keyframes itemFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .item-img-wrap {
          position: relative;
          width: 90px;
          height: 90px;
          flex-shrink: 0;
          border-radius: 12px;
          overflow: hidden;
        }

        .item-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .menu-item:hover .item-img {
          transform: scale(1.08);
        }

        .item-type-badge {
          position: absolute;
          top: 6px;
          left: 6px;
          width: 18px;
          height: 18px;
          border-radius: 4px;
          border: 2px solid ${`var(--badge-border)`};
          background: var(--item-bg);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .type-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .veg-dot { background: #22c55e; }
        .nonveg-dot { background: #ef4444; }

        .item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }

        .item-name {
          font-family: 'Playfair Display', serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .item-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .item-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }

        .item-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--accent);
          letter-spacing: -0.02em;
        }

        .item-price span {
          font-size: 0.75rem;
          font-weight: 400;
          opacity: 0.7;
        }

        .add-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 5px 14px;
          border-radius: 50px;
          border: 1px solid var(--accent-border);
          background: transparent;
          color: var(--accent);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          letter-spacing: 0.03em;
          outline: none;
        }

        .add-btn:hover {
          background: var(--accent);
          color: #fff;
          transform: scale(1.05);
          box-shadow: 0 4px 12px var(--item-shadow);
        }

        .add-btn.added {
          background: #22c55e;
          border-color: #22c55e;
          color: #fff;
          transform: scale(1.05);
        }
      `}</style>

      <div className="menu-item">
        <div className="item-img-wrap">
          <img
            className="item-img"
            src={imgError ? `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80` : item.image}
            alt={item.name}
            onError={() => setImgError(true)}
            loading="lazy"
          />
          <div className="item-type-badge">
            <div className={`type-dot ${item.type === 'veg' ? 'veg-dot' : 'nonveg-dot'}`}></div>
          </div>
        </div>

        <div className="item-info">
          <div className="item-name">{item.name}</div>
          <div className="item-desc">{item.desc}</div>
          <div className="item-footer">
            <div className="item-price">
              <span>₹</span>{item.price}
            </div>
            <button className={`add-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
              {added ? '✓ Added' : '+ Add'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuItem;