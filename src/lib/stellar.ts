import { Networks } from "@stellar/stellar-sdk";

export const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK === "mainnet"
  ? Networks.PUBLIC
  : Networks.TESTNET;

export const HORIZON_URL = process.env.NEXT_PUBLIC_STELLAR_NETWORK === "mainnet"
  ? "https://horizon.stellar.org"
  : "https://horizon-testnet.stellar.org";

export async function connectWallet(): Promise<string | null> {
  try {
    const freighter = await import("@stellar/freighter-api");
    const isConnected = await freighter.isConnected();
    if (!isConnected) return null;
    const { address } = await freighter.getAddress();
    return address;
  } catch {
    return null;
  }
}

export async function getWalletAddress(): Promise<string | null> {
  try {
    const freighter = await import("@stellar/freighter-api");
    const { address } = await freighter.getAddress();
    return address || null;
  } catch {
    return null;
  }
}
