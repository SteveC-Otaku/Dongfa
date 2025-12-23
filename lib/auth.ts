const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS || "admin";

export function isAuthorized(authHeader?: string | null) {
  if (!authHeader) return false;
  const token = authHeader.replace("Basic ", "");
  const decoded = Buffer.from(token, "base64").toString("utf-8");
  const [user, pass] = decoded.split(":");
  return user === ADMIN_USER && pass === ADMIN_PASS;
}




