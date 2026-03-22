import React from "react";

const FilterBar = ({ activeFilter, setActiveFilter, counts }) => {
  const filters = [
    { key: "all", label: "All Items", icon: "✦", color: "#f59e0b", count: counts.all },
    { key: "veg", label: "Pure Veg", icon: "🌿", color: "#22c55e", count: counts.veg },
    { key: "nonveg", label: "Non-Veg", icon: "🍖", color: "#ef4444", count: counts.nonveg },
  ];

  return (
    <>
      <style>{`
        .filter-section {
          padding: 2.5rem 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .filter-heading {
          text-align: center;
        }

        .filter-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 900;
          color: var(--text-primary);
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin: 0 0 6px;
        }

        .filter-heading h2 span {
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-style: italic;
        }

        .filter-heading p {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }

        .divider-line {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 200px;
          margin: 0 auto 4px;
        }

        .divider-line::before,
        .divider-line::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, transparent, var(--accent));
        }

        .divider-line::after {
          background: linear-gradient(to left, transparent, var(--accent));
        }

        .divider-diamond {
          color: var(--accent);
          font-size: 0.6rem;
        }

        .filter-bar {
          display: flex;
          gap: 12px;
          padding: 6px;
          background: var(--filter-bg);
          border-radius: 60px;
          border: 1px solid var(--border);
          backdrop-filter: blur(10px);
        }

        .filter-btn {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 24px;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
          background: transparent;
          color: var(--text-muted);
          outline: none;
          white-space: nowrap;
        }

        .filter-btn:hover {
          color: var(--text-primary);
          transform: translateY(-1px);
        }

        .filter-btn.active {
          background: var(--active-filter-bg);
          color: var(--text-primary);
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }

        .filter-btn.active[data-filter="all"] {
          background: linear-gradient(135deg, rgba(245,158,11,0.2), rgba(239,68,68,0.2));
          border: 1px solid rgba(245,158,11,0.4);
          color: #f59e0b;
        }

        .filter-btn.active[data-filter="veg"] {
          background: linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05));
          border: 1px solid rgba(34,197,94,0.4);
          color: #22c55e;
        }

        .filter-btn.active[data-filter="nonveg"] {
          background: linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05));
          border: 1px solid rgba(239,68,68,0.4);
          color: #ef4444;
        }

        .filter-icon {
          font-size: 1rem;
          transition: transform 0.3s ease;
        }

        .filter-btn:hover .filter-icon,
        .filter-btn.active .filter-icon {
          transform: scale(1.2) rotate(-5deg);
        }

        .filter-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 22px;
          height: 22px;
          padding: 0 6px;
          border-radius: 50px;
          font-size: 0.7rem;
          font-weight: 700;
          background: var(--count-bg);
          color: var(--text-muted);
          transition: all 0.3s ease;
        }

        .filter-btn.active .filter-count {
          background: rgba(255,255,255,0.2);
          color: inherit;
        }

        .filter-btn.active[data-filter="all"] .filter-count { background: rgba(245,158,11,0.2); color: #f59e0b; }
        .filter-btn.active[data-filter="veg"] .filter-count { background: rgba(34,197,94,0.2); color: #22c55e; }
        .filter-btn.active[data-filter="nonveg"] .filter-count { background: rgba(239,68,68,0.2); color: #ef4444; }

        @media (max-width: 500px) {
          .filter-bar { gap: 6px; padding: 4px; }
          .filter-btn { padding: 8px 14px; font-size: 0.78rem; }
          .filter-btn span:not(.filter-icon):not(.filter-count) { display: none; }
        }
      `}</style>

      <section className="filter-section">
        <div className="filter-heading">
          <h2>Our <span>Menu</span></h2>
          <div className="divider-line"><span className="divider-diamond">◆</span></div>
          <p>Crafted with love, served with passion</p>
        </div>

        <div className="filter-bar">
          {filters.map(f => (
            <button
              key={f.key}
              className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
              data-filter={f.key}
              onClick={() => setActiveFilter(f.key)}
            >
              <span className="filter-icon">{f.icon}</span>
              <span>{f.label}</span>
              <span className="filter-count">{f.count}</span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
};

export default FilterBar;