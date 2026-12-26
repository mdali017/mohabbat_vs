import { IsoBox, IsoDrum } from "@/components/iso";

const WHITE = "#e8ecff";
const CORAL = "#f7768e";
const MARIGOLD = "#ff9e64";
const INK = "#1a1b2e";
const BLUE = "#5b86f0";

/** The same stack as the 3D scene, drawn as SVG. Shows first, and stays when 3D is off. */
export function StackPoster() {
  return (
    <svg viewBox="-190 -205 380 400" className="h-full w-full" aria-hidden="true">
      <g transform="translate(0 78)">
        <IsoBox x={-100} z={-100} w={200} h={13} d={200} color="#a583f0" />
        {[[-50, -50], [45, -50], [-50, 45], [45, 45]].map(([x, z], i) => (
          <g key={i}>
            <IsoDrum x={x} z={z} y={13} r={27} h={14} color={i % 2 ? WHITE : INK} />
            <IsoDrum x={x} z={z} y={29} r={27} h={14} color={i % 2 ? WHITE : INK} />
          </g>
        ))}
      </g>
      <g transform="translate(0 -8)">
        <IsoBox x={-100} z={-100} w={200} h={13} d={200} color={BLUE} />
        {[[-72, -72], [40, -72], [-72, 40]].map(([x, z], i) => (
          <IsoBox key={i} x={x} z={z} y={13} w={32} h={14} d={32} color={WHITE} />
        ))}
        <IsoBox x={-22} z={-22} y={13} w={44} h={26} d={44} color={INK} />
        <IsoBox x={40} z={40} y={13} w={32} h={14} d={32} color={WHITE} />
      </g>
      <g transform="translate(0 -94)">
        <IsoBox x={-100} z={-100} w={200} h={13} d={200} color={WHITE} />
        <IsoBox x={-90} z={-90} y={13} w={34} h={7} d={180} color={BLUE} />
        {[MARIGOLD, CORAL, BLUE].map((color, i) => (
          <IsoBox key={color} x={-44 + i * 46} z={-88} y={13} w={38} h={9} d={34} color={color} />
        ))}
        {[18, 30, 24, 42, 34, 54].map((h, i) => (
          <IsoBox key={i} x={-44 + i * 23} z={-34} y={13} w={15} h={h} d={15} color={i === 5 ? CORAL : BLUE} />
        ))}
        {[10, 36, 62].map((z) => (
          <IsoBox key={z} x={-44} z={z} y={13} w={132} h={5} d={16} color="#a9b5e8" />
        ))}
      </g>
    </svg>
  );
}
