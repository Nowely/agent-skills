import assert from "node:assert/strict";
import { setImmediate as tick } from "node:timers/promises";
import test from "node:test";
import { observePending } from "../plugin/modules/observation/observe.mjs";

for (const fails of [false, true]) {
  test(`starts immediately and holds delivery on ${fails ? "rejection" : "success"}`, async () => {
    const events = [];
    const failure = new Error("offline");
    const result = await observePending({
      async run(hold) {
        const first = hold("first", () => {
          events.push("read");
          return fails ? Promise.reject(failure) : Promise.resolve(7);
        });
        assert.deepEqual(events, ["read"]);
        await hold("other", async () => events.push("second"));
        try {
          return await first;
        } catch (error) {
          assert.equal(error, failure);
          return "fallback";
        } finally {
          events.push("delivered");
        }
      },
      async sample(label) {
        assert.equal(label, "first");
        await tick();
        return [...events];
      },
    });
    assert.deepEqual(result.observation, { label: "first", during: ["read", "second"] });
    assert.equal(result.value, fails ? "fallback" : 7);
    assert.deepEqual(events, ["read", "second", "delivered"]);
  });
}

test("no call cannot be mistaken for an empty intermediate result", async () => {
  const x = await observePending({ run: () => 1, sample: () => assert.fail() });
  assert.deepEqual(x, { value: 1, observation: null });
});

test("an early finish drains the sample and discards it", async () => {
  let detached, sampled = false;
  const x = await observePending({
    async run(hold) {
      detached = hold("later", async () => 42);
      await tick();
      return "early";
    },
    async sample() {
      await tick();
      sampled = true;
      return 0;
    },
  });
  assert.equal(sampled, true);
  assert.deepEqual(x, { value: "early", observation: null });
  assert.equal(await detached, 42);
});

test("a failed sample releases and drains the operation", async () => {
  let delivered = false;
  await assert.rejects(observePending({
    async run(hold) {
      await hold("read", async () => 42);
      await tick();
      delivered = true;
    },
    sample() { throw new Error("capture"); },
  }), /capture/);
  assert.equal(delivered, true);
});

test("preserves action and synchronous dependency errors", async () => {
  const sample = () => assert.fail();
  const fail = () => { throw new Error("failure"); };
  await assert.rejects(observePending({ run: fail, sample }), /failure/);
  await assert.rejects(observePending({ run: hold => hold("sync", fail), sample }), /failure/);
  await assert.rejects(observePending({
    run: hold => hold("read", async () => fail()),
    sample: () => 0,
  }), /failure/);
});

test("observes a lost intermediate state even when both actions finish alike", async () => {
  async function check(keep) {
    let rows = ["a", "b"];
    return observePending({
      async run(hold) {
        const refresh = hold("refresh", async () => ["b"]);
        if (!keep) rows = [];
        rows = await refresh;
        return rows;
      },
      sample: () => [...rows],
    });
  }
  const base = await check(true);
  const changed = await check(false);
  assert.deepEqual(changed.value, base.value);
  assert.deepEqual(base.observation.during, ["a", "b"]);
  assert.deepEqual(changed.observation.during, []);
});

test("immediate returns cannot validate a detached read", async () => {
  let detached;
  function start(hold) {
    detached = hold("detached", async () => "late");
    return 1;
  }
  for (const run of [start, async hold => start(hold)]) {
    const result = await observePending({ run, sample: () => 5 });
    assert.deepEqual(result, { value: 1, observation: null });
    assert.equal(await detached, "late");
  }
});

test("neither error masks the other if the action and the sample fail", async () => {
  const action = new Error("offline");
  const sample = new Error("no panel");
  await assert.rejects(observePending({
    run: hold => hold("read", async () => { throw action; }),
    sample() { throw sample; },
  }), error => {
    assert.ok(error instanceof AggregateError);
    assert.deepEqual(error.errors, [action, sample]);
    return true;
  });
});
