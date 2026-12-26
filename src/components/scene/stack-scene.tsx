"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { startTransition, useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  ExtrudeGeometry,
  MathUtils,
  Shape,
  type Group,
  type Mesh,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const WHITE = "#e8ecff";
const PALE = "#a9b5e8";
const CORAL = "#f7768e";
const MARIGOLD = "#ff9e64";
const INK = "#1a1b2e";
const BLUE = "#5b86f0";
const VIOLET = "#a583f0";
const GREEN = "#9ece6a";

const SIZE = 3.4;
const THICK = 0.22;
const { damp, lerp, smoothstep } = MathUtils;

type Vec3 = [number, number, number];

const shapes = new Map<string, RoundedBoxGeometry>();

/** Many blocks share a size, so each size is built once and kept. */
function roundedBox(w: number, h: number, d: number, radius: number) {
  const key = [w, h, d, radius].join();
  let shape = shapes.get(key);
  if (!shape) {
    shape = new RoundedBoxGeometry(w, h, d, 2, Math.min(radius, h / 2.01, w / 2.01, d / 2.01));
    shape.translate(0, h / 2, 0);
    shapes.set(key, shape);
  }
  return shape;
}

/** Rounded block. Position is the centre of its bottom face. */
function Block({ size, at, color, radius = 0.05, ref }: { size: Vec3; at: Vec3; color: string; radius?: number; ref?: (mesh: Mesh | null) => void }) {
  const [w, h, d] = size;
  return (
    <mesh ref={ref} geometry={roundedBox(w, h, d, radius)} dispose={null} position={at} castShadow receiveShadow>
      <meshLambertMaterial color={color} />
    </mesh>
  );
}

const Slab = ({ color }: { color: string }) => (
  <Block size={[SIZE, THICK, SIZE]} at={[0, -THICK, 0]} color={color} radius={0.1} />
);

/** Top plate: a dashboard. Bars breathe, the cursor follows the visitor. */
function InterfacePlate({ pointer }: { pointer: RefObject<{ x: number; y: number }> }) {
  const bars = useRef<(Mesh | null)[]>([]);
  const cursor = useRef<Mesh>(null);
  const arrow = useMemo(() => {
    const s = new Shape();
    s.moveTo(0, 0);
    s.lineTo(0, -0.62);
    s.lineTo(0.15, -0.48);
    s.lineTo(0.26, -0.72);
    s.lineTo(0.37, -0.67);
    s.lineTo(0.27, -0.44);
    s.lineTo(0.47, -0.42);
    s.closePath();
    return new ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 });
  }, []);
  useEffect(() => () => arrow.dispose(), [arrow]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    bars.current.forEach((bar, i) => {
      if (bar) bar.scale.y = 1 + 0.28 * Math.sin(t * 1.1 + i * 0.9);
    });
    const c = cursor.current;
    if (c) {
      c.position.x = damp(c.position.x, 0.45 + pointer.current.x * 0.8, 4, delta);
      c.position.z = damp(c.position.z, 0.75 - pointer.current.y * 0.6, 4, delta);
      c.position.y = 0.5 + Math.sin(t * 1.6) * 0.04;
    }
  });

  return (
    <group>
      <Slab color={WHITE} />
      <Block size={[0.56, 0.1, 3]} at={[-1.32, 0, 0]} color={BLUE} />
      {[-1.15, -0.8, -0.45, -0.1].map((z, i) => (
        <Block key={z} size={[0.34, 0.05, 0.13]} at={[-1.32, 0.1, z]} color={i === 1 ? MARIGOLD : WHITE} radius={0.02} />
      ))}
      {[MARIGOLD, CORAL, BLUE].map((color, i) => (
        <Block key={color} size={[0.68, 0.13, 0.56]} at={[-0.56 + i * 0.82, 0, -1.2]} color={color} />
      ))}
      {[0.34, 0.52, 0.42, 0.7, 0.58, 0.9, 0.76].map((h, i) => (
        <Block
          key={i}
          ref={(mesh) => { bars.current[i] = mesh; }}
          size={[0.2, h * 0.75, 0.2]}
          at={[-0.76 + i * 0.32, 0, -0.32]}
          color={i === 5 ? CORAL : BLUE}
          radius={0.04}
        />
      ))}
      {[0.34, 0.68, 1.02, 1.36].map((z, i) => (
        <group key={z}>
          <Block size={[2.2, 0.06, 0.22]} at={[0.24, 0, z]} color={PALE} radius={0.03} />
          <Block size={[0.3, 0.05, 0.12]} at={[1.08, 0.06, z]} color={i % 2 ? MARIGOLD : BLUE} radius={0.02} />
        </group>
      ))}
      <mesh ref={cursor} geometry={arrow} rotation={[-Math.PI / 2, 0, 0.35]} position={[0.45, 0.5, 0.75]} castShadow>
        <meshLambertMaterial color={INK} />
      </mesh>
    </group>
  );
}

const NODES: [number, number][] = [[-1.15, -1.15], [0.1, -1.25], [1.2, -0.75], [1.15, 1.1], [-0.2, 1.25], [-1.25, 0.35]];

/** Middle plate: one hub, six routes, requests running along them. */
function ApiPlate() {
  const pulses = useRef<(Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    pulses.current.forEach((pulse, i) => {
      if (!pulse) return;
      const phase = (clock.elapsedTime * 0.45 + i * 0.37) % 2;
      const k = smoothstep(phase < 1 ? phase : 2 - phase, 0.05, 0.95);
      const [x, z] = NODES[i];
      pulse.position.set(x * k, 0.16, z * k);
    });
  });
  return (
    <group>
      <Slab color={BLUE} />
      {NODES.map(([x, z], i) => (
        <group key={i}>
          <group rotation={[0, -Math.atan2(z, x), 0]}>
            <Block size={[Math.hypot(x, z), 0.05, 0.1]} at={[Math.hypot(x, z) / 2, 0, 0]} color={WHITE} radius={0.02} />
          </group>
          <Block size={[0.54, 0.26, 0.54]} at={[x, 0, z]} color={WHITE} radius={0.08} />
          <Block size={[0.24, 0.06, 0.24]} at={[x, 0.26, z]} color={i % 2 ? VIOLET : MARIGOLD} radius={0.03} />
          <mesh ref={(mesh) => { pulses.current[i] = mesh; }} position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.085, 16, 16]} />
            <meshLambertMaterial color={MARIGOLD} emissive={MARIGOLD} emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}
      <Block size={[0.9, 0.46, 0.9]} at={[0, 0, 0]} color={INK} radius={0.12} />
      <Block size={[0.42, 0.08, 0.42]} at={[0, 0.46, 0]} color={GREEN} radius={0.04} />
    </group>
  );
}

const DRUMS: { at: [number, number]; color: string; discs: number }[] = [
  { at: [-0.95, -0.95], color: INK, discs: 4 },
  { at: [0.15, -1.0], color: WHITE, discs: 3 },
  { at: [1.1, -0.95], color: MARIGOLD, discs: 2 },
];

/** Bottom plate: storage drums and a table whose rows are read in turn. */
function DataPlate() {
  const rows = useRef<(Group | null)[]>([]);
  useFrame(({ clock }) => {
    rows.current.forEach((row, i) => {
      if (row) row.position.y = 0.13 * Math.max(0, Math.sin(clock.elapsedTime * 1.4 - i * 0.8)) ** 3;
    });
  });
  return (
    <group>
      <Slab color={VIOLET} />
      {DRUMS.map(({ at: [x, z], color, discs }) =>
        Array.from({ length: discs }, (_, i) => (
          <mesh key={`${x}-${i}`} position={[x, 0.1 + i * 0.21, z]} castShadow receiveShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.17, 48]} />
            <meshLambertMaterial color={color} />
          </mesh>
        )),
      )}
      {[0, 1, 2, 3].map((r) => (
        <group key={r} ref={(group) => { rows.current[r] = group; }}>
          {[0, 1, 2, 3].map((c) => (
            <Block
              key={c}
              size={[c === 0 ? 0.9 : 0.58, 0.08, 0.34]}
              at={[c === 0 ? -1.02 : -0.2 + (c - 1) * 0.68, 0, -0.02 + r * 0.44]}
              color={r === 0 ? INK : c === 3 ? GREEN : WHITE}
              radius={0.03}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

const LINKS: [number, number][] = [[-1.45, 1.45], [1.45, -1.45], [1.45, 1.45], [-1.45, -1.45]];

type StackProps = {
  /** Which plate is in view, 0 to 3. */
  progress: RefObject<number>;
  /** Where phones keep room for the stack, as a share of the canvas height. */
  stage: RefObject<number>;
  onReady: () => void;
  /** A small stack on its own, breathing in place, instead of the scroll journey. */
  floating?: boolean;
};

function Stack({ progress, stage, onReady, floating = false, count }: StackProps & { count: number }) {
  const { viewport } = useThree();
  const rig = useRef<Group>(null);
  const plates = useRef<(Group | null)[]>([]);
  const traffic = useRef<(Mesh | null)[]>([]);
  const guides = useRef<(Mesh | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0 });
  const eased = useRef(progress.current ?? 0);
  const ready = useRef(false);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }, rawDelta) => {
    const group = rig.current;
    if (!group) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = (eased.current = damp(eased.current, progress.current ?? 0, 5, delta));
    const time = clock.elapsedTime;

    // Hero: a closed stack. Then it opens and the view walks down plate by plate.
    const open = smoothstep(t, 0, 1);
    const gap = floating ? 1.5 + Math.sin(time * 0.7) * 0.28 : lerp(1.02, 3.1, open);
    const focus = floating ? 0 : t < 1 ? lerp(0, gap, open) : gap * (2 - t);

    const wide = viewport.width > viewport.height * 1.05;
    const scale = wide
      ? Math.min(1.12, viewport.width / 10.2)
      : Math.min(0.74, viewport.width / 5.6) * lerp(0.84, 1, open);
    const x = wide ? viewport.width * 0.235 : 0;
    // Phones: scroll with the space kept for it, then stay pinned near the top.
    const y = wide ? -0.15 : (0.5 - Math.max(0.265, stage.current ?? 1)) * viewport.height - 0.16 * (1 - open);

    if (floating) {
      group.position.set(0, 0, 0);
      group.scale.setScalar(Math.min(viewport.width / 5.3, viewport.height / 7));
    } else {
      group.position.set(x, y - focus * scale, 0);
      group.scale.setScalar(scale);
    }
    const sway = floating ? Math.sin(time * 0.4) * 0.45 : Math.sin(time * 0.35) * 0.05;
    group.rotation.y = damp(group.rotation.y, -Math.PI / 4 + pointer.current.x * 0.22 + t * 0.16 + sway, 5, delta);
    group.rotation.x = damp(group.rotation.x, -pointer.current.y * 0.07, 5, delta);

    plates.current.forEach((plate, i) => {
      if (!plate) return;
      const near = Math.max(0, 1 - Math.abs(t - (i + 1)));
      plate.position.y = (1 - i) * gap + Math.sin(time * 0.9 + i * 1.3) * 0.035;
      plate.scale.setScalar(1 + near * 0.1);
    });

    traffic.current.forEach((dot, i) => {
      if (!dot) return;
      const phase = (time * 0.32 + i * 0.29) % 1;
      const k = i % 2 ? phase : 1 - phase;
      const lower = i < 4 ? 0 : -gap;
      dot.position.y = lower + lerp(0.1, gap - THICK - 0.1, k);
      dot.scale.setScalar((floating ? 1 : open) * Math.sin(phase * Math.PI));
    });

    guides.current.forEach((line, i) => {
      if (!line) return;
      // From the top of one plate to the underside of the next.
      const length = gap - THICK - 0.04;
      line.position.y = (i < 4 ? 0 : -gap) + length / 2;
      line.scale.y = length;
    });

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={rig} rotation={[0, -Math.PI / 4, 0]}>
      <group ref={(group) => { plates.current[0] = group; }}><InterfacePlate pointer={pointer} /></group>
      <group ref={(group) => { plates.current[1] = group; }}>{count > 1 && <ApiPlate />}</group>
      <group ref={(group) => { plates.current[2] = group; }}>{count > 2 && <DataPlate />}</group>
      {[...LINKS, ...LINKS].map(([x, z], i) => (
        <mesh key={`guide-${i}`} ref={(mesh) => { guides.current[i] = mesh; }} position={[x, 0, z]}>
          <cylinderGeometry args={[0.014, 0.014, 1, 8]} />
          <meshBasicMaterial color="#7aa2f7" />
        </mesh>
      ))}
      {[...LINKS, ...LINKS].map(([x, z], i) => (
        <mesh key={i} ref={(mesh) => { traffic.current[i] = mesh; }} position={[x, 0, z]}>
          <boxGeometry args={[0.13, 0.26, 0.13]} />
          <meshLambertMaterial color={i % 2 ? WHITE : MARIGOLD} />
        </mesh>
      ))}
    </group>
  );
}

/** Once every plate is in, compiles the shaders off the main thread. */
function Warmup({ onDone }: { onDone: () => void }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let live = true;
    gl.compileAsync(scene, camera).then(() => live && onDone());
    return () => { live = false; };
  }, [gl, scene, camera, onDone]);
  return null;
}

export default function StackScene({ active, ...stack }: StackProps & { active: boolean }) {
  const [plates, setPlates] = useState(1);
  const [warm, setWarm] = useState(false);
  const onDone = useCallback(() => setWarm(true), []);
  // Add one plate at a time, leaving room for taps and scrolling in between.
  useEffect(() => {
    if (plates === 3) return;
    const id = setTimeout(() => startTransition(() => setPlates(plates + 1)), 60);
    return () => clearTimeout(id);
  }, [plates]);

  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={[1, 1.75]}
      frameloop={warm && active ? "always" : "never"}
      camera={{ position: [0, 6.4, 10], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        // Reading shader logs blocks the page. Only worth it while developing.
        gl.debug.checkShaderErrors = process.env.NODE_ENV === "development";
      }}
      aria-hidden="true"
    >
      <hemisphereLight args={["#ffffff", "#6a78d8", 1.7]} />
      <directionalLight
        position={[5, 9, 4]}
        intensity={1.55}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-far={28}
        shadow-intensity={0.7}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[-6, 3, 6]} intensity={0.45} color="#c9d0ff" />
      <Stack {...stack} count={plates} />
      {plates === 3 && <Warmup onDone={onDone} />}
    </Canvas>
  );
}
