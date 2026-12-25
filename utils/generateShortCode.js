import crypto from "node:crypto";

export default function generateShortCode() {
  return crypto.randomBytes(6).toString("hex");
}
