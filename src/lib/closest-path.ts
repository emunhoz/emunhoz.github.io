const MIN_TOLERANCE = 2;
const TOLERANCE_RATIO = 0.4;

function normalize(path: string): string {
  return path.toLowerCase().replace(/^\/+|\/+$/g, "");
}

function lastSegment(path: string): string {
  return path.split("/").at(-1) ?? "";
}

// O(a·b) Levenshtein with a single rolling row.
function editDistance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length];
}

function isCloseEnough(distance: number, input: string): boolean {
  return distance <= Math.max(MIN_TOLERANCE, Math.floor(input.length * TOLERANCE_RATIO));
}

// O(p·n·m) for p paths; fine for a site with a few dozen pages.
export function findClosestPath(input: string, paths: readonly string[]): string | undefined {
  const target = normalize(input);
  if (!target) return undefined;

  const scored = paths
    .filter((path) => normalize(path))
    .map((path) => {
      const candidate = normalize(path);
      const fullDistance = editDistance(target, candidate);
      const segmentDistance = editDistance(lastSegment(target), lastSegment(candidate));
      const isSegmentMatch = isCloseEnough(segmentDistance, lastSegment(target));
      return { path, distance: Math.min(fullDistance, isSegmentMatch ? segmentDistance : Infinity) };
    })
    .toSorted((a, b) => a.distance - b.distance);

  const best = scored.at(0);
  return best && isCloseEnough(best.distance, target) ? best.path : undefined;
}
