import React from "react";
import WalletConnect from "./components/WalletConnect";
import Dashboard from "./components/Dashboard";
import Racing3D from "./components/Racing3D";  // ✅ import the component

function App() {
  return (
    <div style={{ padding: "50px", color: "white", backgroundColor: "#111" }}>
      <h1>✅ Shelby Velocity Dashboard</h1>
      <WalletConnect />
      <Dashboard />
      <Racing3D />  {/* ✅ render the component here */}
    </div>
  );
}

export default App;
