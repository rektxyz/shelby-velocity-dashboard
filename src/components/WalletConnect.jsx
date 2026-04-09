import React from "react";
import { useStore } from "../store/useStore";

const WalletConnect = () => {
  const { wallet, setWallet } = useStore();

  const connectWallet = () => setWallet("0x123...ABC");

  return (
    <div style={{ margin: "20px" }}>
      {wallet ? (
        <p>Connected Wallet: {wallet}</p>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
};

export default WalletConnect;
