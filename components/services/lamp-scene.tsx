'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

/** Scroll progress (0–1) of a pinned section. */
function progressOf(el: HTMLElement | null) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const span = r.height - window.innerHeight;
  return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
}
const ease = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export type LampLook = { glaze: string; shade: string };
type Live = { lit: number; explode: number };

/** A ceramic table lamp built from simple shapes. `live` is read every frame: lit turns the bulb on, explode pulls the parts apart. */
function Lamp({ look, live }: { look: LampLook; live: React.RefObject<Live> }) {
  const body = useMemo(() => {
    const pts = [[0, 0], [0.42, 0], [0.47, 0.03], [0.54, 0.18], [0.57, 0.34], [0.53, 0.52], [0.42, 0.68], [0.28, 0.8], [0.2, 0.88], [0.19, 0.95], [0.15, 0.97], [0, 0.97]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 72);
  }, []);
  const stem = useRef<THREE.Mesh>(null);
  const socket = useRef<THREE.Mesh>(null);
  const bulb = useRef<THREE.Mesh>(null);
  const shade = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  useFrame(() => {
    const { lit, explode: e } = live.current ?? { lit: 0, explode: 0 };
    if (stem.current) stem.current.position.y = 1.2 + e * 0.35;
    if (socket.current) socket.current.position.y = 1.48 + e * 0.7;
    if (bulb.current) {
      bulb.current.position.y = 1.6 + e * 1.0;
      (bulb.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.15 + lit * 3.2;
    }
    if (shade.current) {
      shade.current.position.y = 1.62 + e * 1.45;
      (shade.current.material as THREE.MeshStandardMaterial).emissiveIntensity = lit * 0.55;
    }
    if (light.current) {
      light.current.position.y = 1.6 + e * 1.0;
      light.current.intensity = lit * 5;
    }
  });
  return (
    <group>
      <mesh geometry={body} castShadow receiveShadow>
        <meshStandardMaterial color={look.glaze} roughness={0.42} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.45, 0.012, 12, 72]} />
        <meshStandardMaterial color="#C9A25A" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh ref={stem} position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.5, 24]} />
        <meshStandardMaterial color="#C9A25A" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh ref={socket} position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.075, 0.065, 0.12, 24]} />
        <meshStandardMaterial color="#2A2A28" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh ref={bulb} position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshStandardMaterial color="#FFF4DE" emissive="#FFC873" emissiveIntensity={0.15} roughness={0.2} />
      </mesh>
      <mesh ref={shade} position={[0, 1.62, 0]} castShadow>
        <cylinderGeometry args={[0.36, 0.6, 0.6, 72, 1, true]} />
        <meshStandardMaterial color={look.shade} side={THREE.DoubleSide} roughness={0.92} emissive="#FFC873" emissiveIntensity={0} />
      </mesh>
      <pointLight ref={light} position={[0, 1.6, 0]} intensity={0} distance={4} color="#FFC873" />
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} castShadow />
      <directionalLight position={[-4, 2, -2]} intensity={0.45} color="#CBFF65" />
    </>
  );
}

type Track = { track: React.RefObject<HTMLElement | null>; look: LampLook };

/* ---------- Hero: turns as you scroll, then the light comes on ---------- */

function HeroRig({ track, look }: Track) {
  const g = useRef<THREE.Group>(null);
  const live = useRef<Live>({ lit: 0, explode: 0 });
  useFrame((state, dt) => {
    const p = progressOf(track.current);
    if (g.current) {
      g.current.rotation.y = p * Math.PI * 2.2 + state.clock.elapsedTime * 0.12;
      g.current.position.y = -0.95 + Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
    }
    const target = ease(clamp01((p - 0.6) / 0.25));
    live.current.lit += (target - live.current.lit) * Math.min(1, dt * 6);
    state.camera.position.z = 4.3 - p * 0.6;
    state.camera.lookAt(0, 0, 0);
  });
  return (
    <group ref={g}>
      <Lamp look={look} live={live} />
    </group>
  );
}

export function HeroLamp({ track, look }: Track) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.35, 4.3], fov: 34 }} gl={{ alpha: true, antialias: true }} shadows>
      <Lights />
      <HeroRig track={track} look={look} />
      <ContactShadows position={[0, -0.95, 0]} opacity={0.35} scale={4} blur={2.6} far={2} />
    </Canvas>
  );
}

/* ---------- Configurator: drag to spin, change the finish ---------- */

function Glow({ live, on }: { live: React.RefObject<Live>; on: boolean }) {
  useFrame((_, dt) => {
    live.current.lit += ((on ? 1 : 0) - live.current.lit) * Math.min(1, dt * 5);
  });
  return null;
}

export function ConfigLamp({ look, lit }: { look: LampLook; lit: boolean }) {
  const live = useRef<Live>({ lit: 0, explode: 0 });
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.6, 4.2], fov: 34 }} gl={{ alpha: true, antialias: true }} shadows>
      <Lights />
      <Glow live={live} on={lit} />
      <group position={[0, -0.95, 0]}>
        <Lamp look={look} live={live} />
      </group>
      <ContactShadows position={[0, -0.95, 0]} opacity={0.38} scale={4} blur={2.4} far={2} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.9} target={[0, 0, 0]} />
    </Canvas>
  );
}

/* ---------- Exploded view, driven by scroll ---------- */

function ExplodeRig({ track, look }: Track) {
  const g = useRef<THREE.Group>(null);
  const live = useRef<Live>({ lit: 0, explode: 0 });
  useFrame((state) => {
    const p = progressOf(track.current);
    const e = ease(clamp01((p - 0.08) / 0.6));
    live.current.explode = e;
    live.current.lit = ease(clamp01((p - 0.78) / 0.15)) * 0.8;
    if (g.current) {
      g.current.rotation.y = -0.5 + p * 1.4;
      g.current.position.y = -1.0 - e * 0.55;
    }
    state.camera.lookAt(0, 0, 0);
  });
  return (
    <group ref={g}>
      <Lamp look={look} live={live} />
    </group>
  );
}

export function ExplodedLamp({ track, look }: Track) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.3, 6], fov: 34 }} gl={{ alpha: true, antialias: true }}>
      <Lights />
      <ExplodeRig track={track} look={look} />
    </Canvas>
  );
}

/* ---------- In your room: drops in at real size ---------- */

function DropRig({ track, look }: Track) {
  const g = useRef<THREE.Group>(null);
  const live = useRef<Live>({ lit: 0.4, explode: 0 });
  useFrame((state) => {
    const p = progressOf(track.current);
    const t = ease(clamp01((p - 0.1) / 0.4));
    if (g.current) {
      g.current.position.y = -0.95 + (1 - t) * 1.6;
      g.current.scale.setScalar(0.6 + t * 0.4);
      g.current.rotation.y = 0.6 - t * 0.6 + Math.sin(state.clock.elapsedTime * 0.6) * 0.04;
    }
  });
  return (
    <group ref={g}>
      <Lamp look={look} live={live} />
    </group>
  );
}

export function RoomLamp({ track, look }: Track) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.6, 6.4], fov: 34 }} gl={{ alpha: true, antialias: true }} shadows>
      <Lights />
      <DropRig track={track} look={look} />
      <ContactShadows position={[0, -0.96, 0]} opacity={0.55} scale={3} blur={2} far={1.5} />
    </Canvas>
  );
}
