// Which catalogue models answer to a named family, and what to do about it. The catalogue ID and the provider ID say
// how a model is routed, not what it is: an alias `router/primary` can be GLM 5.2, and `glm-gateway/deepseek-v3` is
// DeepSeek. A model's identity is its `family` field, as lowercase tokens split on anything but letters, digits and
// dots (`glm-flash` is [glm, flash]); a model with no `family` is read from its `name`, then from the last segment
// of its upstream `modelID`. Version tokens (`5.2`) are not part of an identity; a requested version must be a token
// of the model's name or upstream ID. The provider ID and the catalogue ID never decide a family.
const tokens = (text) => String(text ?? "").toLowerCase().split(/[^\p{L}\p{N}.]+/u).filter(Boolean);
const isVersion = (token) => /^v?\d+(\.\d+)*$/.test(token);
const startsWith = (tokenList, prefix) => prefix.length <= tokenList.length && prefix.every((t, i) => tokenList[i] === t);
const last = (id) => String(id ?? "").split("/").pop();

function identityOf(model, words) {
  if (typeof model.family === "string" && model.family) {
    const family = tokens(model.family);
    return startsWith(family, words) ? family : null;
  }
  for (const source of [model.name, last(model.modelID)]) {
    const identity = tokens(source).filter((t) => !isVersion(t));
    if (startsWith(identity, words)) return identity;
  }
  return null;
}
const hasVersions = (model, versions) => {
  const own = new Set([...tokens(model.name), ...tokens(last(model.modelID))]);
  return versions.every((v) => own.has(v));
};
const keyOf = (model) => `${model.providerID}/${model.id}`;

// `models` are catalogue entries, newest release first. An exact family line (its tokens equal the request's) is the
// only line used when one exists, so `GLM` is the glm line and not `glm-flash`; naming the sub-line (`GLM Flash`)
// makes it the exact one. With no exact line, every line that starts with the request's tokens counts, newest first
// across them (`DeepSeek` with only `deepseek-flash` and `deepseek-pro`). Then, in order: a requested version no
// candidate has asks; several providers ask; one provider's newest candidate is used; none is unresolved.
// Returns { request, result: "use" | "ask" | "unresolved", model, reason, candidates } with catalogue `provider/id` keys.
export function resolveFamily(models, request) {
  const all = tokens(request);
  const words = all.filter((t) => !isVersion(t)), versions = all.filter(isVersion);
  const outcome = (result, model, reason, candidates) => ({ request, result, model, reason, candidates: candidates.map(keyOf) });
  if (!words.length) return outcome("unresolved", null, null, []);
  const matched = models.map((model) => ({ model, identity: identityOf(model, words) })).filter((m) => m.identity);
  const exact = matched.filter((m) => m.identity.length === words.length);
  let pool = (exact.length ? exact : matched).map((m) => m.model);
  if (!pool.length) return outcome("unresolved", null, null, []);
  if (versions.length) {
    const withVersion = pool.filter((m) => hasVersions(m, versions));
    if (!withVersion.length) return outcome("ask", null, "version-missing", pool);
    pool = withVersion;
  }
  if (new Set(pool.map((m) => m.providerID)).size > 1) return outcome("ask", null, "several-providers", pool);
  return { ...outcome("use", null, null, pool), model: keyOf(pool[0]) };
}
