import React, { useState } from "react";
import { Link } from "react-router-dom";
import WalletModal from "../components/WalletModal"; // Make sure this file exists (from previous step)

const dlmmPools = [
  {
    name: "TRUMP-USDC",
    step: 50,
    fee: "0.10%",
    tvl: "$315,994,649.01",
    vol: "$51,565,228.00",
    feeTvl: "0.02%",
    icon: "/logo.svg"
  },
  {
    name: "SOL-USDC",
    step: 4,
    fee: "0.04%",
    tvl: "$2,918,907.91",
    vol: "$23,334,759.00",
    feeTvl: "0.32%",
    icon: "/logo.svg"
  }
];

export default function HomePage() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div
      style={{
        background: "#181222",
        color: "#fff",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "30px"
      }}
    >

      {/* Wallet modal */}
      <WalletModal open={openModal} onClose={() => setOpenModal(false)} />

      {/* HEADER / NAV */}
      <header style={{ display: "flex", alignItems: "center", marginBottom: "24px" }}>
        <img src="/logo.svg" alt="Meteora" style={{ width: 32, marginRight: 16 }} />

        <nav>
          <Link to="/" style={navItem}>Home</Link>
          <Link to="/pools" style={navItem}>Pools</Link>
          <Link to="/portfolio" style={navItem}>Portfolio</Link>
          <Link to="/guide" style={navItem}>LP Starter Guide</Link>
          <Link to="/docs" style={navItem}>Docs</Link>
        </nav>

        <button
          onClick={() => setOpenModal(true)}
          style={{
            marginLeft: "auto",
            backgroundColor: "#ff4a00",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Connect Wallet
        </button>
      </header>

      {/* BODY */}
      <div style={{ maxWidth: "900px", margin: "36px auto 0 auto", textAlign: "center" }}>

        <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>We build liquidity pools</h1>
        <div style={{ color: "#b3b3c0", marginBottom: 30 }}>
          For Liquidity Providers, Launchpads, and Launches
        </div>

        {/* Stats section */}
        <div style={{ display: "flex", justifyContent: "center", gap: "36px", marginBottom: 32 }}>
          {statCard("Total Value Locked", "$755.33M")}
          {statCard("Swap Volume", "$277.12B")}
          {statCard("Fees Generated", "$1.45B")}
        </div>

        {/* Explore Pools */}
        <div style={{ textAlign: "left", margin: "40px 0 16px 0", fontSize: "2rem", fontWeight: "bold" }}>
          Explore Pools
        </div>

        <input
          type="text"
          placeholder="Search by ticker, pool name or pool address"
          style={searchBox}
        />

        {/* DLMM Table */}
        <div style={{ background: "#23203a", borderRadius: 14, padding: "0 0 14px 0" }}>
          <div style={{ display: "flex", alignItems: "center", padding: "24px 22px 6px 22px" }}>
            <div style={{ fontWeight: "bold", fontSize: "1.4rem" }}>DLMM Pools</div>

            <div style={{ marginLeft: 15, color: "#b3b3c0" }}>
              Enabling LPs to earn more through dynamic fees, precise liquidity concentration,
              and flexible liquidity strategies.
            </div>

            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center" }}>
              <Link to="/docs" style={createPoolBtn}>Create Pool +</Link>
              <Link to="/docs" style={viewAllBtn}>View All</Link>
            </div>
          </div>

          <table style={tableStyle}>
            <thead>
              <tr style={{ background: "none", color: "#b3b3c0", textAlign: "left" }}>
                <th style={{ padding: "16px 0 9px 42px" }}>Pool</th>
                <th>TVL</th>
                <th>24h Vol</th>
                <th>24h Fee/TVL</th>
                <th />
              </tr>
            </thead>

            <tbody>
              {dlmmPools.map(pool => (
                <tr key={pool.name} style={{ borderTop: "1px solid #29223a" }}>
                  <td style={{ padding: "18px 0 13px 42px", display: "flex", alignItems: "center" }}>
                    <img src={pool.icon} alt={pool.name}
                         style={{ width: 30, height: 30, marginRight: 12 }} />
                    <span style={{ fontWeight: "bold", fontSize: 19 }}>{pool.name}</span>

                    <span style={chipText}>Bin Step {pool.step}</span>
                    <span style={chipText}>
                      Fee <b style={{ color: "#ffe27a" }}>{pool.fee}</b>
                    </span>
                  </td>

                  <td style={rowValue}>{pool.tvl}</td>
                  <td style={rowValue}>{pool.vol}</td>
                  <td style={{ color: "#ffe27a", fontWeight: "bold" }}>{pool.feeTvl}</td>

                  <td>
                    <span style={arrowBtn}>&gt;</span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

/* ---------- CSS AS JS OBJECTS ---------- */

const navItem = {
  margin: "0 14px",
  color: "#fff",
  textDecoration: "none",
  fontWeight: "bold"
};

const searchBox = {
  width: "100%",
  background: "#211e30",
  color: "#fff",
  border: "1px solid #333",
  borderRadius: 7,
  padding: "16px 18px",
  fontSize: 18,
  marginBottom: 34
};

const createPoolBtn = {
  color: "#ff7d29",
  textDecoration: "none",
  marginRight: 24,
  fontWeight: "bold"
};

const viewAllBtn = {
  color: "#d0cdf8",
  opacity: 0.7
};

const tableStyle = {
  width: "100%",
  background: "transparent",
  borderCollapse: "collapse",
  marginTop: 10
};

const rowValue = {
  fontWeight: 500
};

const chipText = {
  marginLeft: 8,
  fontSize: 15,
  opacity: 0.7
};

const arrowBtn = {
  padding: "9px 16px",
  background: "#232138",
  borderRadius: "12px",
  fontWeight: "bold",
  color: "#888",
  marginLeft: 18,
  cursor: "pointer"
};

/* Helper for the stats above */
function statCard(label, value) {
  return (
    <div style={{
      background: "#23203b",
      borderRadius: 12,
      minWidth: 240,
      padding: "32px 0"
    }}>
      <div style={{ opacity: 0.75, marginBottom: 6 }}>{label}</div>
      <div style={{ fontWeight: "bold", fontSize: 28 }}>{value}</div>
    </div>
  );
}
