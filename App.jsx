import React from "react";
import WalletConnect from "./components/WalletConnect";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div style={{ padding: "50px", color: "white", backgroundColor: "#111" }}>
      <h1>✅ Shelby Velocity Dashboard</h1>
      <WalletConnect />
      <Dashboard />
    </div>
  );
}

export default App;
