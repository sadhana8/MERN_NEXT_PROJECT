import { Client as workflowClient } from "@upstash/workflow";
import { QStash_TOKEN, QSTASH_URL } from "./env.js";

export const workflowClient = new workflowClient({
    bashUrl: QSTASH_URL,
    token: QStash_TOKEN,
});