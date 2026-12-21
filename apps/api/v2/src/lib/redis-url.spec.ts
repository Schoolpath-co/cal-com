import { buildBullRedisUrl } from "./redis-url";

describe("buildBullRedisUrl", () => {
  it("leaves local redis URLs unchanged", () => {
    expect(buildBullRedisUrl("redis://localhost:6379", "development")).toBe("redis://localhost:6379");
  });

  it("adds tls for production redis:// URLs", () => {
    expect(buildBullRedisUrl("redis://cache.example:6379", "production")).toBe(
      "redis://cache.example:6379?tls=true"
    );
  });

  it("does not append tls when the URL already uses rediss", () => {
    expect(buildBullRedisUrl("rediss://default:token@upstash.example:6379", "production")).toBe(
      "rediss://default:token@upstash.example:6379"
    );
  });
});
