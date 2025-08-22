import { Client, PrivateKey } from "@hashgraph/sdk";
import dotenv from "dotenv";

dotenv.config();

const operatorId = process.env.OPERATOR_ID;
const operatorKey = PrivateKey.fromStringECDSA(process.env.OPERATOR_KEY);

const client = Client.forTestnet().setOperator(operatorId, operatorKey);

console.log("Connected to Hedera with operator:", operatorId);
