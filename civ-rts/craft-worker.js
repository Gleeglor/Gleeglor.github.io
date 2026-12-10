/* Plain worker — no Vite/TS transform on the main thread. */
/** @typedef {{ result: string, count: number, shape: (string|null)[][]|null, ingredients: string[] }} Recipe */

let recipesCache = null;
/** @type {Map<string, Recipe[]> | null} */
let byIngIndex = null;

function altKey(name) {
  return name.endsWith('_planks') ? '*_planks' : name;
}

function ensureIndex(recipes) {
  if (byIngIndex) return byIngIndex;
  /** @type {Map<string, Recipe[]>} */
  const byIng = new Map();
  for (const r of recipes) {
    const seen = new Set();
    for (const ing of r.ingredients || []) {
      const k = altKey(ing);
      if (seen.has(k)) continue;
      seen.add(k);
      let bucket = byIng.get(k);
      if (!bucket) {
        bucket = [];
        byIng.set(k, bucket);
      }
      bucket.push(r);
    }
  }
  byIngIndex = byIng;
  return byIng;
}

/**
 * Direct crafts only (all ingredients already in stock).
 * @param {Map<string, number>} have itemId → count
 * @param {Recipe[]} recipes
 * @param {number} maxResults
 */
function directCraftables(have, recipes, maxResults) {
  /** Precompute alt-key totals so available() is O(1). */
  const haveKeys = new Set();
  /** @type {Map<string, number>} */
  const altTotals = new Map();
  for (const [item, count] of have) {
    if (count <= 0) continue;
    const k = altKey(item);
    haveKeys.add(k);
    haveKeys.add(item);
    altTotals.set(k, (altTotals.get(k) || 0) + count);
    if (k !== item) altTotals.set(item, (altTotals.get(item) || 0) + count);
  }
  if (haveKeys.size === 0) return [];

  const byIng = ensureIndex(recipes);
  /** @type {Map<string, any>} */
  const best = new Map();
  const considered = new Set();

  for (const key of haveKeys) {
    const bucket = byIng.get(key);
    if (!bucket) continue;
    for (const recipe of bucket) {
      if (considered.has(recipe)) continue;
      considered.add(recipe);
      const ings = recipe.ingredients || [];
      if (!ings.length) continue;

      /** @type {Map<string, number>} */
      const req = new Map();
      let ok = true;
      for (const ing of ings) {
        const k = altKey(ing);
        if (!altTotals.has(k) && !altTotals.has(ing)) {
          ok = false;
          break;
        }
        req.set(k, (req.get(k) || 0) + 1);
      }
      if (!ok) continue;

      let times = Infinity;
      for (const [k, per] of req) {
        const avail = altTotals.get(k) || 0;
        times = Math.min(times, Math.floor(avail / per));
      }
      if (!Number.isFinite(times) || times <= 0) continue;

      const maxCraftable = times * (recipe.count || 1);
      const prev = best.get(recipe.result);
      if (prev && prev.maxCraftable >= maxCraftable) continue;

      let tableRequired = false;
      if (recipe.shape) {
        for (let r = 0; r < 3 && !tableRequired; r++) {
          for (let c = 0; c < 3; c++) {
            if (recipe.shape[r] && recipe.shape[r][c] && (r >= 2 || c >= 2)) {
              tableRequired = true;
              break;
            }
          }
        }
      }

      // Slim payload — avoid cloning huge recipe graphs back to the UI thread.
      best.set(recipe.result, {
        result: recipe.result,
        countPerCraft: recipe.count || 1,
        maxCraftable,
        tableRequired,
        steps: [
          {
            times,
            recipe: {
              result: recipe.result,
              count: recipe.count || 1,
              shape: recipe.shape,
              ingredients: ings,
            },
          },
        ],
      });
    }
  }

  return [...best.values()]
    .sort((a, b) => b.maxCraftable - a.maxCraftable || a.result.localeCompare(b.result))
    .slice(0, maxResults);
}

async function ensureRecipes() {
  if (recipesCache) return recipesCache;
  const res = await fetch(new URL('recipes.json', self.location.href));
  if (!res.ok) throw new Error('recipes.json HTTP ' + res.status);
  recipesCache = await res.json();
  byIngIndex = null;
  ensureIndex(recipesCache);
  return recipesCache;
}

self.onmessage = async (ev) => {
  const reqId = ev.data && ev.data.reqId != null ? ev.data.reqId : null;
  try {
    const { haveEntries, maxResults, preload } = ev.data || {};
    if (preload) {
      await ensureRecipes();
      self.postMessage({
        ok: true,
        preloaded: true,
        recipeCount: recipesCache.length,
        reqId,
      });
      return;
    }
    await ensureRecipes();
    const have = new Map(haveEntries || []);
    const t0 = performance.now();
    const plans = directCraftables(have, recipesCache, maxResults || 60);
    self.postMessage({
      ok: true,
      plans,
      ms: Math.round(performance.now() - t0),
      reqId,
    });
  } catch (e) {
    self.postMessage({
      ok: false,
      error: e && e.message ? e.message : String(e),
      reqId,
    });
  }
};
