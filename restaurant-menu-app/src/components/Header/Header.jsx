import React from "react";
import CartButton from "../CartButton/CartButton.jsx";

const Header = ({ theme, toggleTheme }) => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        .header-ticker {
          height: 30px;
          overflow: hidden;
          background: linear-gradient(90deg, #f59e0b, #ef4444, #f59e0b);
          background-size: 200% 100%;
          animation: tickerGrad 6s linear infinite;
          display: flex;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 1001;
        }
        @keyframes tickerGrad {
          0%   { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .ticker-track {
          display: flex;
          animation: tickerScroll 28s linear infinite;
          white-space: nowrap;
          will-change: transform;
        }
        @keyframes tickerScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .ticker-item {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.67rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fff;
          padding: 0 26px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .ticker-sep { opacity: 0.55; font-size: 0.55rem; }

        .header {
          position: sticky;
          top: 30px;
          z-index: 1000;
          padding: 0 2rem;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-bottom: 1px solid var(--border);
          background: var(--header-bg);
          transition: background 0.4s ease, border-color 0.4s;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .logo-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          box-shadow: 0 4px 15px rgba(245,158,11,0.4);
          animation: logoPulse 3s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes logoPulse {
          0%,100% { box-shadow: 0 4px 15px rgba(245,158,11,0.4); }
          50%      { box-shadow: 0 4px 26px rgba(245,158,11,0.75); }
        }
        .logo-text { display: flex; flex-direction: column; }
        .logo-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.35rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          line-height: 1;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .logo-tagline {
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.65rem;
          font-style: italic;
          letter-spacing: 0.16em;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-top: 2px;
        }

        .header-center {
          display: flex;
          align-items: center;
          gap: 2px;
          background: var(--filter-bg);
          padding: 4px;
          border-radius: 50px;
          border: 1px solid var(--border);
        }
        .nav-pill {
          padding: 6px 18px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          color: var(--text-muted);
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          outline: none;
          white-space: nowrap;
        }
        .nav-pill:hover {
          color: var(--text-primary);
          background: var(--active-filter-bg);
          transform: translateY(-1px);
        }
        .nav-pill.active {
          background: linear-gradient(135deg, rgba(245,158,11,0.18), rgba(239,68,68,0.12));
          color: var(--accent);
          border: 1px solid rgba(245,158,11,0.3);
          font-weight: 600;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .live-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 13px;
          border-radius: 50px;
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.3);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          color: #22c55e;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .live-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #22c55e;
          animation: livePulse 1.5s ease-in-out infinite;
        }
        @keyframes livePulse {
          0%,100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.4; transform: scale(0.8); }
        }

        .theme-toggle {
          width: 56px; height: 30px;
          border-radius: 50px; border: none;
          cursor: pointer; position: relative; outline: none;
          transition: all 0.4s ease;
          background: THEME_BG;
          box-shadow: THEME_SHADOW;
        }
        .theme-toggle::before {
          content: '';
          position: absolute;
          top: 3px; left: KNOB_LEFT;
          width: 24px; height: 24px;
          border-radius: 50%; background: white;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        .theme-toggle-icon {
          position: absolute; top: 50%;
          transform: translateY(-50%);
          font-size: 0.72rem;
          left: ICON_LEFT; right: ICON_RIGHT;
        }

        @media (max-width: 860px) { .header-center { display: none; } }
        @media (max-width: 600px) {
          .header { padding: 0 1rem; height: 62px; top: 0; }
          .logo-name { font-size: 1.1rem; }
          .live-badge { display: none; }
          .header-ticker { display: none; }
        }
      `}
      </style>

      <style>{`
        .theme-toggle {
          background: ${theme === 'dark' ? 'linear-gradient(135deg,#1e1b4b,#312e81)' : 'linear-gradient(135deg,#fbbf24,#f59e0b)'} !important;
          box-shadow: ${theme === 'dark' ? '0 2px 12px rgba(99,102,241,0.4)' : '0 2px 12px rgba(251,191,36,0.4)'} !important;
        }
        .theme-toggle::before {
          left: ${theme === 'dark' ? '29px' : '3px'} !important;
        }
        .theme-toggle-icon {
          left: ${theme === 'dark' ? '7px' : 'auto'} !important;
          right: ${theme === 'dark' ? 'auto' : '7px'} !important;
        }
      `}</style>

      {/* Scrolling ticker */}
      <div className="header-ticker">
        <div className="ticker-track">
          {[0, 1].map(i => (
            <span key={i} style={{ display: 'inline-flex' }}>
              <span className="ticker-item">🍽️ Fresh ingredients daily <span className="ticker-sep">✦</span></span>
              <span className="ticker-item">🔥 Chef's Special: Mutton Rogan Josh <span className="ticker-sep">✦</span></span>
              <span className="ticker-item">🌿 New veg options added <span className="ticker-sep">✦</span></span>
              <span className="ticker-item">⏰ Open 11 AM – 11 PM <span className="ticker-sep">✦</span></span>
              <span className="ticker-item">🎉 Free dessert on orders above ₹999 <span className="ticker-sep">✦</span></span>
              <span className="ticker-item">📞 Reservations: +91 98765 43210 <span className="ticker-sep">✦</span></span>
            </span>
          ))}
        </div>
      </div>

      {/* Main header */}
      <header className="header">
        <div className="header-left">
          <div className="logo-icon">🍽️</div>
          <div className="logo-text">
            <span className="logo-name">Saffron &amp; Spice</span>
            <span className="logo-tagline">A Culinary Journey</span>
          </div>
        </div>

        {/* <nav className="header-center">
          <button className="nav-pill active">Menu</button>
          <button className="nav-pill">About</button>
          <button className="nav-pill">Reservations</button>
          <button className="nav-pill">Gallery</button>
        </nav> */}

        <div className="header-right">
          <div className="live-badge">
            <span className="live-dot"></span>
            Open Now
          </div>
          <CartButton />
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
            <span className="theme-toggle-icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;