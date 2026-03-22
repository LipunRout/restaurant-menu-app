import React from "react";

const Footer = () => {
  return (
    <>
      <style>{`
        .footer {
          margin-top: 4rem;
          padding: 2.5rem 2rem;
          border-top: 1px solid var(--border);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 200px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #f59e0b, transparent);
        }

        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 900;
          font-style: italic;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        }

        .footer-tagline {
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.85rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 20px;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 24px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .footer-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-decoration: none;
          letter-spacing: 0.05em;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .footer-link:hover { color: var(--accent); }

        .footer-info {
          display: flex;
          justify-content: center;
          gap: 24px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .footer-info-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .footer-divider {
          width: 60px;
          height: 1px;
          background: var(--border);
          margin: 16px auto;
        }

        .footer-copy {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          color: var(--text-muted);
          opacity: 0.6;
          letter-spacing: 0.05em;
        }

        .footer-hearts {
          display: inline-flex;
          gap: 4px;
          margin: 0 4px;
          animation: heartBeat 2s ease-in-out infinite;
        }

        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-logo">Saffron & Spice</div>
        <div className="footer-tagline">A Culinary Journey Since 2015</div>

        <div className="footer-info">
          <div className="footer-info-item">📍 <span>12 Flavor Street, Foodie Lane</span></div>
          <div className="footer-info-item">📞 <span>+91 98765 43210</span></div>
          <div className="footer-info-item">⏰ <span>11 AM – 11 PM Daily</span></div>
        </div>

        <div className="footer-links">
          {['About Us', 'Reservations', 'Gallery', 'Catering', 'Contact'].map(link => (
            <span key={link} className="footer-link">{link}</span>
          ))}
        </div>

        <div className="footer-divider"></div>

        <div className="footer-copy">
          Made with <span className="footer-hearts">❤️</span> for food lovers · © 2025 Saffron & Spice
        </div>
      </footer>
    </>
  );
};

export default Footer;