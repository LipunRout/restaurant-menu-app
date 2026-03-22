import React, { useState } from "react";
import MenuItem from "../MenuItem/MenuItem.jsx";

const MenuCategory = ({ category, activeFilter }) => {
  const [isOpen, setIsOpen] = useState(true);

  const filteredItems = category.items.filter(item =>
    activeFilter === "all" ? true : item.type === activeFilter
  );

  if (filteredItems.length === 0) return null;

  return (
    <>
      <style>{`
        .category-block {
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--border);
          background: var(--card-bg);
          transition: all 0.3s ease;
          animation: categorySlideIn 0.5s ease forwards;
        }

        @keyframes categorySlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .category-block:hover {
          border-color: var(--accent-border);
          box-shadow: 0 8px 40px var(--card-shadow);
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 0;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          height: 120px;
          border: none;
          background: none;
          width: 100%;
          text-align: left;
        }

        .category-cover {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .category-header:hover .category-cover {
          transform: scale(1.05);
        }

        .category-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.3) 100%);
          z-index: 1;
        }

        .category-info {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 0 20px;
          width: 100%;
        }

        .category-emoji {
          font-size: 2rem;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
          transition: transform 0.3s ease;
        }

        .category-header:hover .category-emoji {
          transform: scale(1.15) rotate(-5deg);
        }

        .category-text {
          flex: 1;
        }

        .category-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: #fff;
          line-height: 1.1;
          letter-spacing: -0.01em;
        }

        .category-meta {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.6);
          margin-top: 3px;
        }

        .category-meta span {
          color: rgba(255,255,255,0.9);
          font-weight: 500;
        }

        .accordion-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          color: #fff;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          flex-shrink: 0;
        }

        .accordion-icon.open {
          transform: rotate(180deg);
          background: rgba(245,158,11,0.3);
          border-color: rgba(245,158,11,0.5);
        }

        .items-count-pill {
          padding: 4px 12px;
          border-radius: 50px;
          background: rgba(245,158,11,0.2);
          border: 1px solid rgba(245,158,11,0.4);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          color: #f59e0b;
          backdrop-filter: blur(10px);
          white-space: nowrap;
        }

        .category-body {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .category-body.open {
          max-height: 2000px;
        }

        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 12px;
          padding: 16px;
        }

        @media (max-width: 640px) {
          .items-grid { grid-template-columns: 1fr; }
          .category-header { height: 90px; }
          .category-name { font-size: 1.1rem; }
        }
      `}</style>

      <div className="category-block">
        <button className="category-header" onClick={() => setIsOpen(!isOpen)}>
          <img className="category-cover" src={category.image} alt={category.category} loading="lazy" />
          <div className="category-overlay"></div>
          <div className="category-info">
            <span className="category-emoji">{category.emoji}</span>
            <div className="category-text">
              <div className="category-name">{category.category}</div>
              <div className="category-meta">
                <span>{filteredItems.length}</span> items available
              </div>
            </div>
            <div className="items-count-pill">{filteredItems.length} Items</div>
            <div className={`accordion-icon ${isOpen ? 'open' : ''}`}>▾</div>
          </div>
        </button>

        <div className={`category-body ${isOpen ? 'open' : ''}`}>
          <div className="items-grid">
            {filteredItems.map(item => (
              <MenuItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuCategory;