import React from "react";

export default function WalletModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: 500,
          background: "#1b1a27",
          borderRadius: 12,
          padding: "28px 30px",
          color: "#fff",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <div
          onClick={onClose}
          style={{
            position: "absolute",
            right: 20,
            top: 20,
            cursor: "pointer",
            fontSize: 22,
            opacity: 0.7,
          }}
        >
          ✕
        </div>

        <h2 style={{ marginBottom: 10 }}>Connect Wallet</h2>
        <p style={{ color: "#aaa", fontSize: 14, marginBottom: 20 }}>
          By connecting your wallet, you confirm that you understand and accept
          the terms of service.
        </p>

        {/* Recommended */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ marginBottom: 10, opacity: 0.8 }}>Recommended</div>
          <div style={{ display: "flex", gap: 14 }}>
            <WalletButton name="Jupiter Extension" icon="/logo.svg" />
          </div>
        </div>

        {/* Top Wallets */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ marginBottom: 10, opacity: 0.8 }}>Top Wallets</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
            }}
          >
            <WalletButton name="Jupiter Mobile" icon="/logo.svg" />
            <WalletButton name="Phantom" icon="/logo.svg" />
            <WalletButton name="Solflare" icon="/logo.svg" />
            <WalletButton name="Backpack" icon="/logo.svg" />
            <WalletButton name="Coinbase Wallet" icon="/logo.svg" />
            <WalletButton name="OKX Wallet" icon="/logo.svg" />
          </div>
        </div>

        {/* WalletConnect */}
        <div>
          <div style={{ marginBottom: 10, opacity: 0.8 }}>
            Reown / WalletConnect
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            <WalletButton name="Socials" icon="/logo.svg" />
            <WalletButton name="WalletConnect" icon="/logo.svg" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* A reusable component for each wallet */
function WalletButton({ name, icon }) {
  return (
    <div
      style={{
        background: "#242236",
        borderRadius: 12,
        padding: "16px 12px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        cursor: "pointer",
        border: "1px solid #2f2c41",
      }}
    >
      <img src={icon} alt={name} style={{ width: 34, marginBottom: 10 }} />
      <span style={{ fontSize: 14, textAlign: "center" }}>{name}</span>
    </div>
  );
}
