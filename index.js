// Import Hedera SDK client and Ed25519 private key helper
import { Client, PrivateKey } from "@hashgraph/sdk";

// Import dotenv so we can securely load .env variables
import dotenv from "dotenv";
dotenv.config();

// Load operator account ID (Hedera account) from .env
const operatorId = process.env.OPERATOR_ID;

// Load operator private key as Ed25519 (the modern standard for Hedera + DIDs)
const operatorKey = PrivateKey.fromStringED25519(process.env.OPERATOR_KEY);

// Create a Hedera client for Testnet
const client = Client.forTestnet()
// Set the operator account + key so all transactions are signed with this identity
  .setOperator(operatorId, operatorKey);

// Confirm connection
console.log("✅ Connected to Hedera Testnet with operator account:", operatorId);
