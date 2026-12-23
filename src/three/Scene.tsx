import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import fontData from '../assets/font.json';

type Props = { lite: boolean; still: boolean; home: boolean; onReady: () => void };

const chrome = { color: '#d7e0ee', metalness: 1, roughness: 0.14 } as const;
const steel = { color: '#4b586b', metalness: 1, roughness: 0.34 } as const;

/** Extruded chrome name, fitted to the viewport. */
function Name({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const { size, camera } = useThree();
  const geo = useMemo(() => {
    const font = new FontLoader().parse(fontData as never);
    const g = new TextGeometry('CHIRAG', { font, size: 1.6, depth: 0.42, curveSegments: 8, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.035, bevelSegments: 4 });
    g.computeBoundingBox(); g.center();
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  const width = geo.boundingBox!.max.x - geo.boundingBox!.min.x;
  const cam = camera as THREE.PerspectiveCamera;
  const visible = 2 * Math.tan((cam.fov * Math.PI) / 360) * 9 * (size.width / size.height);
  const fit = Math.min(1.08, (visible * 0.86) / width);
  const born = useRef<number | null>(null);
  useFrame(({ clock, pointer }) => {
    const g = ref.current!;
    born.current ??= clock.elapsedTime;
    const t = still ? 1 : Math.min(1, (clock.elapsedTime - born.current) / 1.8);
    const e = 1 - Math.pow(1 - t, 4);
    g.scale.setScalar(fit);
    g.position.set(0, (size.width < 700 ? 1.55 : 0.95) - (1 - e) * 0.9, -(1 - e) * 5);
    g.rotation.set(still ? 0 : -pointer.y * 0.08 + (1 - e) * 0.9, still ? 0 : pointer.x * 0.16, 0);
  });
  return <group ref={ref}><mesh geometry={geo}><meshStandardMaterial {...chrome} /></mesh></group>;
}

/** Three nested gimbal rings with tick marks — the lab's centrepiece. */
function Gimbal({ still }: { still: boolean }) {
  const a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), c = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (still) return;
    a.current!.rotation.x += d * 0.09; b.current!.rotation.y += d * 0.13; c.current!.rotation.x -= d * 0.17;
  });
  const ring = (r: number, t: number, glow: string, mat: typeof chrome | typeof steel) => (
    <>
      <mesh><torusGeometry args={[r, t, 16, 128]} /><meshStandardMaterial {...mat} /></mesh>
      <mesh><torusGeometry args={[r - t * 1.9, 0.012, 8, 128]} /><meshBasicMaterial color={glow} toneMapped={false} /></mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} rotation-z={(i * Math.PI) / 2} position={[Math.cos((i * Math.PI) / 2) * r, Math.sin((i * Math.PI) / 2) * r, 0]}>
          <boxGeometry args={[t * 4.5, t * 3, t * 4]} /><meshStandardMaterial {...steel} />
        </mesh>
      ))}
    </>
  );
  return (
    <group position={[0, 0.7, -3.6]} rotation={[0.25, -0.2, 0]}>
      <group ref={a}>{ring(4.5, 0.11, '#2f6bff', steel)}
        <group ref={b}>{ring(3.7, 0.085, '#38e1ff', chrome)}
          <group ref={c}>{ring(3.0, 0.06, '#2f6bff', steel)}</group>
        </group>
      </group>
    </group>
  );
}

/** Suspended machine parts on several depth layers; they shy away from the pointer. */
function Parts({ lite, still }: { lite: boolean; still: boolean }) {
  const parts = useMemo(() => {
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: lite ? 14 : 34 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      return {
        kind: i % 4,
        p: new THREE.Vector3(side * (3.4 + rnd() * 7), rnd() * 10 - 4.2, -rnd() * 34 + 1.5),
        s: 0.18 + rnd() * 0.42, sp: 0.1 + rnd() * 0.3, ph: rnd() * 6.28,
      };
    });
  }, [lite]);
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock, pointer }) => {
    if (still) return;
    const t = clock.elapsedTime;
    parts.forEach((q, i) => {
      const g = refs.current[i]; if (!g) return;
      const near = 1 / (1 + Math.abs(q.p.z) * 0.12);
      g.position.set(q.p.x - pointer.x * near * 0.9, q.p.y + Math.sin(t * q.sp + q.ph) * 0.3 - pointer.y * near * 0.6, q.p.z);
      g.rotation.set(t * q.sp * 0.6 + q.ph, t * q.sp + q.ph, 0);
    });
  });
  return <>{parts.map((q, i) => (
    <group key={i} ref={(g) => { refs.current[i] = g; }} position={q.p} scale={q.s} rotation={[q.ph, q.ph, 0]}>
      {q.kind === 0 && <mesh><octahedronGeometry args={[1]} /><meshStandardMaterial {...chrome} flatShading /></mesh>}
      {q.kind === 1 && <mesh><torusGeometry args={[0.9, 0.28, 6, 6]} /><meshStandardMaterial {...steel} flatShading /></mesh>}
      {q.kind === 2 && <group>
        <mesh><cylinderGeometry args={[0.2, 0.2, 2.6, 16]} /><meshStandardMaterial {...chrome} /></mesh>
        {[-1.3, 1.3].map((y) => <mesh key={y} position-y={y}><sphereGeometry args={[0.45, 20, 16]} /><meshStandardMaterial {...steel} /></mesh>)}
        <mesh><torusGeometry args={[0.34, 0.05, 8, 32]} /><meshBasicMaterial color="#38e1ff" toneMapped={false} /></mesh>
      </group>}
      {q.kind === 3 && <group>
        <mesh><boxGeometry args={[1.5, 1.5, 0.22]} /><meshStandardMaterial {...steel} /></mesh>
        <mesh position-z={0.13}><ringGeometry args={[0.34, 0.4, 32]} /><meshBasicMaterial color="#2f6bff" toneMapped={false} /></mesh>
      </group>}
    </group>
  ))}</>;
}

/** Floor grid, side pylons and gantry frames that give the room its depth. */
function Architecture() {
  return (
    <group>
      <gridHelper args={[90, 60, '#1d4ed8', '#111c31']} position={[0, -4.6, -20]} />
      {Array.from({ length: 6 }, (_, i) => {
        const z = -4 - i * 7;
        return (
          <group key={i} position-z={z}>
            {[-10, 10].map((x) => (
              <group key={x} position-x={x}>
                <mesh position-y={0.4}><boxGeometry args={[0.45, 10, 0.45]} /><meshStandardMaterial {...steel} /></mesh>
                <mesh position={[x > 0 ? -0.25 : 0.25, 0.4, 0]}><boxGeometry args={[0.03, 7, 0.03]} /><meshBasicMaterial color={i % 2 ? '#38e1ff' : '#2f6bff'} toneMapped={false} /></mesh>
              </group>
            ))}
            <mesh position-y={5.5}><boxGeometry args={[20.4, 0.22, 0.3]} /><meshStandardMaterial {...steel} /></mesh>
          </group>
        );
      })}
    </group>
  );
}

/** Camera follows the pointer and travels deeper into the lab as the page scrolls. */
function Rig({ still, home }: { still: boolean; home: boolean }) {
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ camera, pointer, clock }, d) => {
    const vh = window.innerHeight;
    const first = home ? Math.min(1, window.scrollY / vh) : 1;
    const total = Math.max(1, document.documentElement.scrollHeight - vh);
    const travel = first * 6 + (window.scrollY / total) * 14;
    const k = still ? 1 : 1 - Math.exp(-d * 3);
    camera.position.x += ((still ? 0 : pointer.x * 0.9) - camera.position.x) * k;
    camera.position.y += ((still ? 0 : pointer.y * 0.5) - camera.position.y) * k;
    camera.position.z += (9 - (still ? 0 : travel) - camera.position.z) * k;
    camera.lookAt(0, 0.3, camera.position.z - 9);
    if (light.current && !still) light.current.position.set(Math.sin(clock.elapsedTime * 0.5) * 6, 2 + pointer.y * 2, camera.position.z - 6);
  });
  return <pointLight ref={light} color="#38e1ff" intensity={50} distance={22} position={[4, 2, 2]} />;
}

export default function Scene({ lite, still, home, onReady }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 48 }}
      dpr={lite ? [1, 1.4] : [1, 1.8]}
      frameloop={still ? 'demand' : 'always'}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      eventSource={document.body}
      eventPrefix="client"
      onCreated={() => onReady()}
    >
      <color attach="background" args={['#05070a']} />
      <fog attach="fog" args={['#05070a', 10, 34]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 6, 6]} intensity={1.4} />
      <pointLight position={[-7, -1, 1]} color="#2f6bff" intensity={90} distance={24} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3.2} position={[0, 4, 5]} scale={[12, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[0, 0, 8]} scale={[10, 0.5, 1]} />
        <Lightformer form="rect" intensity={4} color="#2f6bff" position={[-7, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={3} color="#38e1ff" position={[7, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="ring" intensity={1.5} position={[0, -5, 3]} scale={4} />
      </Environment>
      {home && <Name still={still} />}
      <Gimbal still={still} />
      <Parts lite={lite} still={still} />
      <Architecture />
      <Rig still={still} home={home} />
    </Canvas>
  );
}
