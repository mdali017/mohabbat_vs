import Image from "next/image";
import { IsoBox, IsoText } from "@/components/iso";
import type { Project } from "@/lib/types";

const WHITE = "#e8ecff";
const CORAL = "#f7768e";
const MARIGOLD = "#ff9e64";
const INK = "#16161e";
const BLUE = "#6a94f5";
const PALE = "#a9b5e8";

/** Raw material in, factory in the middle, loaded truck out. */
const Erp = () => (
  <svg viewBox="-370 -248 740 462" className="h-full w-full">
    <IsoBox x={-190} z={-150} y={-12} w={400} h={12} d={300} color="#3b4a8a" />
    {[0, 1, 2].map((i) =>
      [0, 1].map((j) =>
        Array.from({ length: 3 - ((i + j) % 2) }, (_, k) => (
          <IsoBox key={`${i}${j}${k}`} x={-172 + j * 44} z={-130 + i * 48} y={k * 17} w={38} h={14} d={40} color={k % 2 ? "#ffb98c" : MARIGOLD} />
        )),
      ),
    )}
    <IsoBox x={-50} z={-126} w={122} h={84} d={150} color={WHITE} />
    <IsoBox x={-38} z={-112} y={84} w={24} h={62} d={24} color={CORAL} />
    <IsoBox x={2} z={-112} y={84} w={24} h={44} d={24} color={CORAL} />
    {[0, 1, 2].map((i) => (
      <IsoBox key={i} x={72} z={-108 + i * 42} y={36} w={3} h={24} d={26} color={BLUE} />
    ))}
    <IsoBox x={-6} z={24} w={40} h={46} d={3} color={INK} />
    {[0, 1, 2].map((i) => (
      <IsoBox key={i} x={-34 + i * 44} z={44} w={34} h={26} d={30} color={i === 1 ? CORAL : MARIGOLD} />
    ))}
    <IsoBox x={104} z={-52} y={10} w={78} h={58} d={106} color={WHITE} />
    <IsoBox x={104} z={60} y={10} w={78} h={42} d={36} color={CORAL} />
    <IsoBox x={112} z={96} y={28} w={62} h={18} d={2} color={INK} />
    {[-30, 24, 70].map((z) => (
      <IsoBox key={z} x={182} z={z} y={0} w={5} h={20} d={20} color={INK} />
    ))}
    <IsoText x={-172} z={128} size={17} fill="#ffffff">PURCHASE</IsoText>
    <IsoText x={-26} z={128} size={17} fill="#ffffff">FACTORY</IsoText>
    <IsoText x={104} z={128} size={17} fill="#ffffff">DEALER</IsoText>
  </svg>
);

/** A waterfall: collected cash, minus each cost, down to what is left. */
const Profit = () => {
  const steps = [
    { label: "CASH IN", from: 0, to: 150, color: MARIGOLD },
    { label: "PRODUCT", from: 94, to: 150, color: PALE },
    { label: "ADS", from: 62, to: 94, color: PALE },
    { label: "COURIER", from: 42, to: 62, color: PALE },
    { label: "PROFIT", from: 0, to: 42, color: CORAL },
  ];
  return (
    <svg viewBox="-404 -308 790 494" className="h-full w-full">
      <IsoBox x={-220} z={-70} y={-10} w={440} h={10} d={190} color="#2b3158" />
      {steps.map(({ label, from, to, color }, i) => (
        <g key={label}>
          {from > 0 && <IsoBox x={-196 + i * 84} z={-42} w={56} h={from} d={56} color="#353d6b" />}
          <IsoBox x={-196 + i * 84} z={-42} y={from} w={56} h={to - from} d={56} color={color} />
          <IsoText x={-196 + i * 84} z={44} size={12} fill="#ffffff">{label}</IsoText>
        </g>
      ))}
    </svg>
  );
};

/** An answer sheet with ক খ গ ঘ options, and a pencil. */
const Exam = () => (
  <svg viewBox="-372 -232 712 445" className="h-full w-full">
    <IsoBox x={-170} z={-190} y={-14} w={310} h={14} d={400} color={BLUE} />
    <IsoBox x={-156} z={-176} w={282} h={8} d={372} color={WHITE} />
    <IsoBox x={-136} z={-158} y={8} w={150} h={5} d={24} color={INK} />
    {[0, 1, 2, 3].map((q) => (
      <g key={q}>
        <IsoBox x={-136} z={-112 + q * 74} y={8} w={236 - (q % 2) * 50} h={3} d={12} color={PALE} />
        {["ক", "খ", "গ", "ঘ"].map((option, i) => {
          const chosen = [1, 3, 0, 2][q] === i;
          return (
            <g key={option}>
              <IsoBox x={-136 + i * 62} z={-88 + q * 74} y={8} w={34} h={chosen ? 13 : 4} d={34} color={chosen ? CORAL : "#cdd6fb"} />
              <IsoText x={-129 + i * 62} z={-62 + q * 74} y={chosen ? 21 : 12} size={24} fill={chosen ? "#ffffff" : INK}>{option}</IsoText>
            </g>
          );
        })}
      </g>
    ))}
    <IsoBox x={168} z={-120} y={0} w={20} h={16} d={24} color={CORAL} />
    <IsoBox x={168} z={-96} y={0} w={20} h={16} d={190} color={INK} />
    <IsoBox x={172} z={94} y={3} w={12} h={10} d={22} color={WHITE} />
  </svg>
);

/** A lit hotel beside its pool. */
const Hotel = () => (
  <svg viewBox="-404 -318 808 505" className="h-full w-full" aria-hidden="true">
    <IsoBox x={-170} z={-160} y={-12} w={340} h={12} d={320} color={WHITE} />
    <IsoBox x={-140} z={-130} w={130} h={148} d={170} color="#7c6bd6" />
    <IsoBox x={-128} z={-118} y={148} w={50} h={18} d={50} color={PALE} />
    {[0, 1, 2, 3].map((floor) =>
      [0, 1, 2, 3].map((room) => (
        <IsoBox key={`r${floor}${room}`} x={-10} z={-116 + room * 40} y={18 + floor * 32} w={3} h={20} d={24} color={(floor * 3 + room) % 4 === 1 ? INK : MARIGOLD} />
      )),
    )}
    {[0, 1, 2, 3].map((floor) =>
      [0, 1, 2].map((room) =>
        floor === 0 && room === 1 ? null : (
          <IsoBox key={`l${floor}${room}`} x={-128 + room * 41} z={40} y={18 + floor * 32} w={24} h={20} d={3} color={(floor + room) % 3 === 0 ? INK : MARIGOLD} />
        ),
      ),
    )}
    <IsoBox x={-92} z={40} w={34} h={34} d={3} color={INK} />
    <IsoBox x={-104} z={43} y={36} w={58} h={6} d={30} color={CORAL} />
    <IsoBox x={36} z={-130} w={112} h={5} d={190} color={PALE} />
    <IsoBox x={48} z={-118} y={5} w={88} h={2} d={166} color="#7dcfff" />
    {[0, 1, 2].map((i) => (
      <IsoBox key={i} x={44 + i * 38} z={84} w={18} h={8} d={48} color={i === 1 ? MARIGOLD : CORAL} />
    ))}
  </svg>
);

const drawings: Record<string, { art: () => React.JSX.Element; field: string; alt: string }> = {
  "naba-erp": { art: Erp, field: "bg-[#24283b]", alt: "Drawing of raw material, a factory and a delivery truck on one floor" },
  "profit-ads-intelligence": { art: Profit, field: "bg-[#1f1d36]", alt: "Chart stepping down from collected cash to profit after product, ads and courier costs" },
  "hotel-management": { art: Hotel, field: "bg-[#2c2440]", alt: "Drawing of a hotel with lit windows beside a pool" },
  "chakri-prep": { art: Exam, field: "bg-[#1d2f3f]", alt: "Drawing of a multiple choice answer sheet with Bangla options" },
};

export function ProjectCover({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  if (project.cover_url) {
    return (
      <Image
        src={project.cover_url}
        alt={`Screenshot of ${project.title}`}
        width={1280}
        height={800}
        sizes={sizes}
        preload={priority}
        className="aspect-[16/10] w-full object-cover object-top"
      />
    );
  }
  const drawing = drawings[project.slug];
  if (drawing) {
    const { art: Art, field, alt } = drawing;
    return (
      <div role="img" aria-label={alt} className={`aspect-[16/10] w-full ${field}`}>
        <Art />
      </div>
    );
  }
  return (
    <div className="flex aspect-[16/10] w-full items-end bg-[#24283b] p-6 text-[#e6eaff]" aria-hidden="true">
      <span className="display text-4xl">{project.title}</span>
    </div>
  );
}
