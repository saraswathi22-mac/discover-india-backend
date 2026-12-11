const appName = process.env.APP_NAME ?? "Discover India";
const port = Number(process.env.PORT ?? 5000);
const nodeEnv = process.env.NODE_ENV ?? "development";

// Validate port
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid PORT: Must be an integer between 1 and 65535");
}

// Validate application environment
if (!["development", "production", "test"].includes(nodeEnv)) {
  throw new Error("Invalid NODE_ENV: Unsupported environment");
}

export const env = {
  appName,
  port,
  nodeEnv,
};