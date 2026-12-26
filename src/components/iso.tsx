/** Small isometric drawing kit for SVG. Units are arbitrary, y points up. */
const COS = 0.866;
const SIN = 0.5;

const at = (x: number, y: number, z: number): [number, number] => [(x - z) * COS, (x + z) * SIN - y];
const path = (...points: [number, number][]) =>
  points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
const shade = (color: string, amount: number) => ({ fill: `color-mix(in oklab, ${color}, #0f111a ${amount}%)` });

type BoxProps = { x: number; y?: number; z: number; w: number; h: number; d: number; color: string };

export function IsoBox({ x, y = 0, z, w, h, d, color }: BoxProps) {
  const top = y + h;
  return (
    <g>
      <polygon points={path(at(x, top, z), at(x + w, top, z), at(x + w, top, z + d), at(x, top, z + d))} fill={color} />
      <polygon points={path(at(x, top, z + d), at(x + w, top, z + d), at(x + w, y, z + d), at(x, y, z + d))} style={shade(color, 16)} />
      <polygon points={path(at(x + w, top, z), at(x + w, top, z + d), at(x + w, y, z + d), at(x + w, y, z))} style={shade(color, 34)} />
    </g>
  );
}

export function IsoDrum({ x, y = 0, z, r, h, color }: { x: number; y?: number; z: number; r: number; h: number; color: string }) {
  const [cx, bottom] = at(x, y, z);
  const rx = r * Math.SQRT2 * COS;
  const ry = r * Math.SQRT2 * SIN;
  return (
    <g>
      <path
        d={`M${cx - rx},${bottom - h} V${bottom} A${rx},${ry} 0 0 0 ${cx + rx},${bottom} V${bottom - h} Z`}
        style={shade(color, 24)}
      />
      <ellipse cx={cx} cy={bottom - h} rx={rx} ry={ry} fill={color} />
    </g>
  );
}

/** Text lying flat on the ground, reading along the x axis. */
export function IsoText({ x, y = 0, z, size, children, fill }: { x: number; y?: number; z: number; size: number; children: string; fill: string }) {
  const [px, py] = at(x, y, z);
  return (
    <text transform={`matrix(${COS} ${SIN} ${-COS} ${SIN} ${px} ${py})`} fontSize={size} fontWeight={750} fill={fill} style={{ fontStretch: "115%" }}>
      {children}
    </text>
  );
}
