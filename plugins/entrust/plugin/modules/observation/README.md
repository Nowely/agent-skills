# Check what happens before a response arrives

Use [observePending](observe.mjs) for a **temporary Node 22+ probe** when the final state can hide a regression. Prefer an existing way to control delivery in the test harness.

Copy the module beside the probe in the run workspace. For a permanent test, use the project's own stub or deferred promise. Check it without the plugin. Never commit an import from the run or plugin directory.

```js
import { observePending } from "./observe.mjs";
import assert from "node:assert/strict";

const { value, observation } = await observePending({
  run: hold => openPanel(key => hold("read", () => fixture.read(key))),
  sample: async () => {
    await nextRender();
    return panel.visibleItems.map(item => item.id);
  },
});
assert.ok(observation, "did not observe a pending read");
assert.deepEqual(observation.during, expectedWhileLoading);
assert.deepEqual(value, expectedResult);
```

Route the relevant async call through `hold(label, read)`. The first call starts immediately. Its value or rejection reaches the caller after `sample(label)` finishes. Other calls proceed. A synchronous throw propagates normally. A failed sample releases the call and fails the probe.

Have `run` wait for the full action, including the response. A click alone often finishes too early. Take an independent snapshot in `sample` without waiting for that response. If no call is held or the action finishes before the sample, `observation` is null. Keep the runner's timeout.

Check an observable consequence against the contract. For preserved behavior, repeat the same action on the original. Keep the original final checks.
