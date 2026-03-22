import React from "react";
import { useCart } from "../../context/CartContext.jsx";

const OrderOptions = () => {
  const { checkoutStep, setCheckoutStep, orderType, setOrderType, tableNo, setTableNo } = useCart();

  if (checkoutStep !== "options") return null;

  const canProceed = orderType && (orderType === "takeaway" || (orderType === "dinein" && tableNo.trim()));

  return (
    <>
      <style>{`
        .oo-overlay {
          position: fixed; inset: 0; z-index: 2000;
          background: rgba(0,0,0,.6);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fadeIn .25s ease;
        }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }

        /* ── Desktop: centered modal ── */
        .oo-modal {
          width: min(480px, 100%);
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 24px;
          overflow: hidden;
          animation: modalPop .4s cubic-bezier(.34,1.56,.64,1);
          box-shadow: 0 24px 60px rgba(0,0,0,.5);
          display: flex;
          flex-direction: column;
        }
        @keyframes modalPop {
          from { transform: scale(.9) translateY(20px); opacity:0; }
          to   { transform: scale(1)  translateY(0);    opacity:1; }
        }

        /* ── Mobile: bottom sheet ── */
        @media (max-width: 600px) {
          .oo-overlay {
            align-items: flex-end;
            padding: 0;
          }
          .oo-modal {
            width: 100%;
            border-radius: 24px 24px 0 0;
            max-height: 92vh;
            overflow-y: auto;
            animation: sheetUp .35s cubic-bezier(.34,1.56,.64,1);
          }
          @keyframes sheetUp {
            from { transform: translateY(100%); opacity:.6; }
            to   { transform: translateY(0);    opacity:1;  }
          }
        }

        /* DRAG HANDLE (mobile only) */
        .oo-handle {
          display: none;
          width: 40px; height: 4px;
          border-radius: 2px;
          background: var(--border);
          margin: 12px auto 0;
        }
        @media(max-width:600px){ .oo-handle { display: block; } }

        /* TOP */
        .oo-top {
          padding: 1.2rem 1.5rem 1rem;
          border-bottom: 1px solid var(--border);
        }
        .oo-back {
          background: none; border: none; cursor: pointer;
          color: var(--muted); font-size: .78rem; padding: 0;
          display: flex; align-items: center; gap: 5px;
          font-family: 'DM Sans', sans-serif; margin-bottom: 10px;
          transition: color .2s; outline: none;
        }
        .oo-back:hover { color: var(--text); }
        .oo-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem; font-weight: 900;
          color: var(--text); line-height: 1.15;
        }
        .oo-title em {
          font-style: italic;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .oo-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: .8rem; color: var(--muted); margin-top: 4px;
        }

        /* BODY */
        .oo-body { padding: 1.2rem 1.5rem 1.5rem; }

        /* OPTIONS — side by side on desktop, stacked on mobile */
        .oo-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 1.2rem;
        }
        @media(max-width:600px){
          .oo-options {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }

        .oo-option {
          position: relative;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 1.1rem 1.2rem;
          border-radius: 18px;
          border: 2px solid var(--border);
          background: var(--item-bg);
          cursor: pointer;
          text-align: left;
          transition: all .3s cubic-bezier(.34,1.56,.64,1);
          outline: none;
          -webkit-tap-highlight-color: transparent;
        }
        /* on desktop keep vertical layout */
        @media(min-width:601px){
          .oo-option {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 1.5rem 1rem;
          }
        }
        .oo-option:hover { border-color: var(--accent-border); transform: translateY(-2px); }
        .oo-option:active { transform: scale(.97); }
        .oo-option.selected {
          border-color: var(--accent);
          background: linear-gradient(135deg, rgba(245,158,11,.12), rgba(239,68,68,.07));
          box-shadow: 0 6px 24px var(--shadow);
          transform: translateY(-2px);
        }

        .oo-option-icon {
          font-size: 2rem;
          flex-shrink: 0;
          line-height: 1;
        }
        @media(min-width:601px){
          .oo-option-icon { font-size: 2.4rem; margin-bottom: 8px; }
        }

        .oo-option-text { flex: 1; }
        .oo-option-label {
          font-family: 'Playfair Display', serif;
          font-size: .95rem; font-weight: 700;
          color: var(--text); margin-bottom: 2px;
          display: block;
        }
        .oo-option-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: .72rem; color: var(--muted); line-height: 1.4;
        }

        /* checkmark badge */
        .oo-check {
          width: 24px; height: 24px; border-radius: 50%;
          background: var(--accent); color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: .72rem; font-weight: 700;
          opacity: 0; transform: scale(0);
          transition: all .25s cubic-bezier(.34,1.56,.64,1);
          flex-shrink: 0;
        }
        @media(min-width:601px){
          .oo-check {
            position: absolute; top: 10px; right: 10px;
          }
        }
        .oo-option.selected .oo-check { opacity: 1; transform: scale(1); }

        /* TABLE INPUT */
        .oo-table-wrap {
          margin-bottom: 1.2rem;
          animation: slideDown .3s ease;
        }
        @keyframes slideDown {
          from { opacity:0; transform:translateY(-6px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .oo-table-label {
          font-family: 'DM Sans', sans-serif; font-size: .8rem;
          font-weight: 600; color: var(--text);
          margin-bottom: 8px; display: flex; align-items: center; gap: 6px;
        }
        .oo-table-input {
          width: 100%; padding: 13px 16px;
          border-radius: 12px; border: 1.5px solid var(--border);
          background: var(--item-bg); color: var(--text);
          font-family: 'DM Sans', sans-serif; font-size: .9rem;
          outline: none; transition: border-color .3s;
          -webkit-appearance: none;
        }
        .oo-table-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(245,158,11,.15); }
        .oo-table-input::placeholder { color: var(--muted); }

        /* INFO BOX */
        .oo-info-box {
          padding: 10px 14px; border-radius: 10px;
          background: rgba(34,197,94,.08);
          border: 1px solid rgba(34,197,94,.22);
          font-family: 'DM Sans', sans-serif; font-size: .75rem;
          color: #22c55e; line-height: 1.5; margin-bottom: 1.2rem;
        }

        /* PROCEED BTN */
        .oo-proceed {
          width: 100%; padding: 15px; border-radius: 14px; border: none;
          background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff;
          font-family: 'DM Sans', sans-serif; font-size: .92rem; font-weight: 700;
          cursor: pointer; letter-spacing: .04em;
          transition: all .3s cubic-bezier(.34,1.56,.64,1);
          outline: none;
          box-shadow: 0 4px 20px rgba(245,158,11,.3);
          -webkit-tap-highlight-color: transparent;
        }
        .oo-proceed:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(245,158,11,.45);
        }
        .oo-proceed:active:not(:disabled) { transform: scale(.97); }
        .oo-proceed:disabled { opacity: .38; cursor: not-allowed; }
      `}</style>

      <div className="oo-overlay" onClick={() => setCheckoutStep("cart")}>
        <div className="oo-modal" onClick={e => e.stopPropagation()}>

          {/* drag handle — mobile only */}
          <div className="oo-handle" />

          {/* Header */}
          <div className="oo-top">
            <button className="oo-back" onClick={() => setCheckoutStep("cart")}>← Back to Cart</button>
            <div className="oo-title">How would you like <em>your order?</em></div>
            <div className="oo-sub">Choose your preferred dining experience</div>
          </div>

          {/* Body */}
          <div className="oo-body">

            {/* Dine In / Take Away */}
            <div className="oo-options">
              <button
                className={`oo-option ${orderType === "dinein" ? "selected" : ""}`}
                onClick={() => setOrderType("dinein")}
              >
                <span className="oo-option-icon">🪑</span>
                <div className="oo-option-text">
                  <span className="oo-option-label">Dine In</span>
                  <span className="oo-option-desc">Enjoy your meal at our restaurant</span>
                </div>
                <div className="oo-check">✓</div>
              </button>

              <button
                className={`oo-option ${orderType === "takeaway" ? "selected" : ""}`}
                onClick={() => { setOrderType("takeaway"); setTableNo(""); }}
              >
                <span className="oo-option-icon">🥡</span>
                <div className="oo-option-text">
                  <span className="oo-option-label">Take Away</span>
                  <span className="oo-option-desc">Pack it up &amp; take it home</span>
                </div>
                <div className="oo-check">✓</div>
              </button>
            </div>

            {/* Table number input */}
            {orderType === "dinein" && (
              <div className="oo-table-wrap">
                <div className="oo-table-label">🪑 Table Number</div>
                <input
                  className="oo-table-input"
                  type="text"
                  placeholder="e.g. Table 5 or Window Seat"
                  value={tableNo}
                  onChange={e => setTableNo(e.target.value)}
                  maxLength={20}
                />
              </div>
            )}

            {/* Takeaway info */}
            {orderType === "takeaway" && (
              <div className="oo-info-box">
                ✅ Your order will be packed and ready at the counter within 20–30 minutes.
              </div>
            )}

            <button
              className="oo-proceed"
              disabled={!canProceed}
              onClick={() => setCheckoutStep("review")}
            >
              Review Order →
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderOptions;