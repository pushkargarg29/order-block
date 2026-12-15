export type DeadlineResult<T> =
  | { status: 'fulfilled'; value: T }
  | { status: 'rejected'; error: unknown }
  | { status: 'timeout' };

export async function settleWithin<T>(promise: Promise<T>, timeoutMs: number): Promise<DeadlineResult<T>> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<DeadlineResult<T>>(resolve => {
    timer = setTimeout(() => resolve({ status: 'timeout' }), timeoutMs);
  });
  const settled = promise.then<DeadlineResult<T>, DeadlineResult<T>>(
    value => ({ status: 'fulfilled', value }),
    error => ({ status: 'rejected', error })
  );
  const result = await Promise.race([settled, timeout]);
  if (timer) clearTimeout(timer);
  return result;
}
