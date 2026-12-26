type Health = { lastSuccessAt: number | null; lastLatencyMs: number | null; failures: number };

const health = new Map<string, Health>();

export function providerRequestStarted() {
  return Date.now();
}

export function providerRequestSucceeded(bucket: string, startedAt: number) {
  const current = health.get(bucket) ?? { lastSuccessAt: null, lastLatencyMs: null, failures: 0 };
  health.set(bucket, {
    lastSuccessAt: Date.now(),
    lastLatencyMs: Math.max(0, Date.now() - startedAt),
    failures: current.failures
  });
}

export function providerRequestFailed(bucket: string) {
  const current = health.get(bucket) ?? { lastSuccessAt: null, lastLatencyMs: null, failures: 0 };
  health.set(bucket, { ...current, failures: current.failures + 1 });
}

export function providerHealth(bucket: string): Health {
  return health.get(bucket) ?? { lastSuccessAt: null, lastLatencyMs: null, failures: 0 };
}
