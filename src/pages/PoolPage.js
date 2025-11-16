import React, { useState } from "react";
import { Link } from "react-router-dom";
import WalletModal from "../components/WalletModal";

const pools = [
  {
    name: "MET-USDC",
    pools: 70,
    tvl: "$6,963,538.00",
    vol: "$16,073,769.00",
    fee: "13.77%",
    icon: "/logo.svg"
  },
  {
    name: "MET-SOL",
    pools: 85,
    tvl: "$3,725,416.00",
    vol: "$10,862,898.00",
    fee: "41.39%",
    icon: "/logo.svg"
  },
  {
    name: "TRUMP-USDC",
    pools: 64,
    tvl: "$315,616,080.00",
    vol: "$53,175,315.00",
    fee: "0.05%",
    icon: "/logo.svg"
  }
];

const menuTabs = [
  "DLMM",
  "DAMM V2",
  "DAMM V1",
  "Stake2Earn Pools",
  "Pools with Farms",
  "LST Pools",
  "Multi-token Pools"
];

export default function App() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div style={{ background: "#181222", color: "#fff", minHeight: "100vh", fontFamily: "Arial, sans-serif", padding: "30px"}}>
      <WalletModal open={openModal} onClose={() => setOpenModal(false)} />
        {/* Header */}
      <header style={{ display: "flex", alignItems: "center" }}>
        <img src="/logo.svg" alt="Meteora" style={{ width: 32, marginRight: 12 }} />
        <nav>
          <Link to="/" style={{ margin: "0 14px", color: "#fff", textDecoration: "none", fontWeight: "bold" }}>Home</Link>
          <Link to="/pools" style={{ margin: "0 14px", color: "#fff", textDecoration: "none", fontWeight: "bold" }}>Pools</Link>
          <Link to="/portfolio" style={{ margin: "0 14px", color: "#fff", textDecoration: "none" }}>Portfolio</Link>
          <Link to="/guide" style={{ margin: "0 14px", color: "#fff", textDecoration: "none" }}>LP Starter Guide</Link>
          <Link to="/docs" style={{ margin: "0 14px", color: "#fff", textDecoration: "none" }}>Docs</Link>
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
          }}>
            Connect Wallet
        </button>
      </header>
      <h1 style={{ fontSize: "3rem", margin: "32px 0 8px 0" }}>DLMM</h1>
      <div>
        DLMM enables LPs to earn more through dynamic fees, precise liquidity concentration, and flexible liquidity strategies.
        <Link to="/docs" style={{ color: "#ffe27a", fontWeight: "bold", marginLeft: 8 }}>Learn about DLMM</Link>
      </div>
      {/* Tabs */}
      <div style={{ display: "flex", margin: "32px 0 12px 0" }}>
        {menuTabs.map(tab => (
          <div
            key={tab}
            style={{
              marginRight: "30px",
              color: tab === "DLMM" ? "#ff4a00" : "#fff",
              borderBottom: tab === "DLMM" ? "2px solid #ff4a00" : "none",
              fontWeight: tab === "DLMM" ? "bold" : "normal",
              cursor: "pointer"
            }}>
            {tab}
          </div>
        ))}
      </div>
      {/* Stats Cards */}
      <div style={{ display: "flex", gap: "30px", margin: "30px 0"}}>
        <div style={{ background: "#29223e", borderRadius: "10px", padding: "30px 20px", minWidth: "320px" }}>
          <div>Total Value Locked</div>
          <div style={{ fontSize: "2em", fontWeight: "bold" }}>$573,531,487.36</div>
        </div>
        <div style={{ background: "#29223e", borderRadius: "10px", padding: "30px 20px", minWidth: "320px" }}>
          <div>Swap Volume</div>
          <div style={{ fontSize: "2em", fontWeight: "bold" }}>$221,891,131.87</div>
        </div>
      </div>
      {/* Search and Create Pool */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <input type="text" placeholder="Search by token name, symbol, mint"
          style={{ width: "350px", padding: "12px 16px", borderRadius: "8px", border: "1px solid #444", fontSize: "1em", background: "#1d182c", color: "#fff", marginRight: "15px" }}/>
        <button style={{ backgroundColor: "#332a48", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "5px", cursor: "pointer", marginRight: "auto" }}>
          Filter
        </button>
        <button style={{
          backgroundColor: "#ff4a00",
          color: "#fff",
          border: "none",
          padding: "12px 24px",
          borderRadius: "5px",
          cursor: "pointer"
        }}>+ Create Pool</button>
      </div>
      {/* Pool Table */}
      <table style={{ width: "100%", background: "#221b31", borderRadius: "10px", overflow: "hidden" }}>
        <thead>
          <tr style={{ background: "#332a48" }}>
            <th style={{ padding: "14px", textAlign: "left", color: "#fff" }}>Pool</th>
            <th style={{ padding: "14px", textAlign: "left", color: "#fff" }}>TVL</th>
            <th style={{ padding: "14px", textAlign: "left", color: "#fff" }}>24h Vol</th>
            <th style={{ padding: "14px", textAlign: "left", color: "#fff" }}>24h Fee/TVL</th>
          </tr>
        </thead>
        <tbody>
          {pools.map(pool => (
            <tr key={pool.name} style={{ borderBottom: "1px solid #312743", cursor: "pointer" }} >
              <td style={{ padding: "20px", display: "flex", alignItems: "center", fontWeight: "bold" }}>
                <img src={pool.icon} alt={pool.name} style={{ width: 30, height: 30, marginRight: 12 }} />
                {pool.name}
                <span style={{ fontSize: "0.9em", opacity: 0.6, background: "#332a48", borderRadius: "10px", padding: "3px 8px", marginLeft: 8 }}>{pool.pools} pools</span>
              </td>
              <td style={{ padding: "20px" }}>{pool.tvl}</td>
              <td style={{ padding: "20px" }}>{pool.vol}</td>
              <td style={{ padding: "20px" }}>{pool.fee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
