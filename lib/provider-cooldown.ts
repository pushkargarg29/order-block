const cooldownUntil = new Map<string, number>();

export function markProviderCooldown(bucket: string, durationMs: number, now = Date.now()): number {
  if (!Number.isFinite(durationMs) || durationMs <= 0) return providerCooldownRemainingMs(bucket, now);
  const until = Math.max(cooldownUntil.get(bucket) ?? 0, now + durationMs);
  cooldownUntil.set(bucket, until);
  return until - now;
}

export function providerCooldownRemainingMs(bucket: string, now = Date.now()): number {
  const remaining = (cooldownUntil.get(bucket) ?? 0) - now;
  if (remaining <= 0) cooldownUntil.delete(bucket);
  return Math.max(0, remaining);
}
