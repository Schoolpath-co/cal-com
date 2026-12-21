export function buildBullRedisUrl(redisUrl: string | undefined, nodeEnv: string | undefined): string {
  if (!redisUrl) return "";
  if (nodeEnv !== "production") return redisUrl;
  if (redisUrl.startsWith("rediss://") || redisUrl.includes("tls=true")) return redisUrl;
  if (redisUrl.includes("?")) {
    return `${redisUrl}&tls=true`;
  }
  return `${redisUrl}?tls=true`;
}
