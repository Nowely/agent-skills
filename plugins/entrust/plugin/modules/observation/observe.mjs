// Hold delivery of the first async result, not the invocation. The test owns its
// action, observation, timeout and assertions. No network or clock hooks.
export async function observePending({ run, sample }) {
  const started = Promise.withResolvers();
  const release = Promise.withResolvers();
  let active = true;
  let held = false;

  function hold(label, read) {
    if (held || !active) return read();
    held = true;
    const result = read();
    started.resolve({ label });
    return Promise.resolve(result).finally(() => release.promise);
  }

  async function perform() {
    try {
      return await run(hold);
    } finally {
      active = false;
      started.resolve(null);
    }
  }

  async function capture() {
    const first = await started.promise;
    if (!first || !active) return null;
    const during = await sample(first.label);
    return active ? { label: first.label, during } : null;
  }

  // Drain both sides, even if sampling fails or the action finishes early.
  const [result, observation] = await Promise.allSettled([perform(), capture().finally(release.resolve)]);
  if (result.status === "rejected") {
    if (observation.status === "rejected") {
      throw new AggregateError([result.reason, observation.reason], "Action and sample both failed");
    }
    throw result.reason;
  }
  if (observation.status === "rejected") throw observation.reason;
  return { value: result.value, observation: observation.value };
}
