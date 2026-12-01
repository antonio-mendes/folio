const INK = "#111111";
const COIN = "#f2c94c";
const COIN_SHADE = "#b9862a";

const COLORS: Record<string, string> = {
  k: INK,
  ".": "#eab08a",
  l: "#ccd4d9",
  v: "#9aa6ae",
  x: "#5c6870",
};

// A cracked safe on a peach tile. The gap in its base is where the coins leak out.
const VAULT = [
  "kkkkkkkkkkkkkkkkkkkkkkkk",
  "k......................k",
  "k..kkkkkkkkkkkkkkkkkk..k",
  "k..klllllllllllllllxk..k",
  "k..klkkkkkkkkkkkkklxk..k",
  "k..klkvvvvvvvvvvkklxk..k",
  "k..klkvvvvkkvvvvvkkxk..k",
  "k..klkvvvkllkvvvvvkxk..k",
  "k..klkvvkllllkvvvkxxk..k",
  "k..klkvvkllxlkvvvvkxk..k",
  "k..klkvvvkxxkvvvvkkxk..k",
  "k..klkvvvvkkvvvvvkxxk..k",
  "k..klkvvvvvvvvvvvvkxk..k",
  "k..klkkkkkkkkkkkkkkxk..k",
  "k..kxxxxxxxxxxxxxxxxk..k",
  "k..kkkkkkkkk..kkkkkkk..k",
  "k...kk...........kk....k",
  "k......................k",
  "k......................k",
  "k......................k",
  "k......................k",
  "k......................k",
  "k......................k",
  "kkkkkkkkkkkkkkkkkkkkkkkk",
];

/** One rect per horizontal run of same-coloured pixels. */
function Pixels({ map }: { map: readonly string[] }) {
  return map.flatMap((row, y) => {
    const runs = [];
    for (let x = 0; x < row.length; ) {
      let end = x + 1;
      while (end < row.length && row[end] === row[x]) end++;
      runs.push(
        <rect key={`${x}-${y}`} x={x} y={y} width={end - x} height={1} fill={COLORS[row[x]]} />,
      );
      x = end;
    }
    return runs;
  });
}

/**
 * A 24×24 pixel safe with a crack in its base, dripping coins onto a pile, for the paper
 * on how crypto holders react to hacks. The animation lives in globals.css (.leaking-vault).
 */
export function LeakingVault({ size, className = "" }: { size: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`leaking-vault ${className}`}
    >
      <Pixels map={VAULT} />

      {/* Three coin positions on the way down; one shows at a time. */}
      {[16, 18, 20].map((y, i) => (
        <g key={y} className={`vault-coin vault-coin-${i + 1}`} opacity="0">
          <rect x="11" y={y} width="2" height="2" fill={COIN} />
          <rect x="12" y={y + 1} width="1" height="1" fill={COIN_SHADE} />
        </g>
      ))}

      {/* The pile. */}
      <rect x="10" y="21" width="4" height="1" fill={COIN} />
      <rect x="8" y="22" width="8" height="1" fill={COIN_SHADE} />
      <rect x="10" y="22" width="3" height="1" fill={COIN} />
    </svg>
  );
}
