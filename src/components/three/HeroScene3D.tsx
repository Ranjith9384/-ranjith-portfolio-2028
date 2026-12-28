"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { HeroFallback } from "./HeroFallback";

const NODE_COUNT = 14;
const PARTICLE_COUNT = 180;

function fibonacciSphere(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push(
      new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
    );
  }
  return points;
}

function ComputationalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const nodePositions = useMemo(() => fibonacciSphere(NODE_COUNT, 2.35), []);

  const lineGeometry = useMemo(() => {
    const verts: number[] = [];
    // Connect each node to its closest neighbors + center to evoke distributed topology
    for (let i = 0; i < nodePositions.length; i++) {
      const a = nodePositions[i];
      // Spokes to core shell on alternate nodes
      if (i % 2 === 0) {
        verts.push(0, 0, 0, a.x * 0.72, a.y * 0.72, a.z * 0.72);
      }
      for (let j = i + 1; j < nodePositions.length; j++) {
        const b = nodePositions[j];
        if (a.distanceTo(b) < 2.25) {
          verts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, [nodePositions]);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Deterministic pseudo-random distribution so hydration never differs
      const seedA = Math.sin(i * 12.9898) * 43758.5453;
      const seedB = Math.sin(i * 78.233) * 43758.5453;
      const seedC = Math.sin(i * 45.164) * 43758.5453;
      const r1 = seedA - Math.floor(seedA);
      const r2 = seedB - Math.floor(seedB);
      const r3 = seedC - Math.floor(seedC);
      const radius = 3.0 + r1 * 3.4;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  const particleGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    return g;
  }, [particlePositions]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      particleGeo.dispose();
    };
  }, [lineGeometry, particleGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speed = reducedMotion ? 0.08 : 1;

    if (rootRef.current) {
      // Subtle mouse-responsive tilt and scroll depth
      const scrollNorm = Math.min(window.scrollY / (window.innerHeight || 900), 1);
      const targetRotY = pointer.x * 0.28 + t * 0.12 * speed;
      const targetRotX = -pointer.y * 0.18 + scrollNorm * 0.42;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dt * 2.5
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 2.5
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.26 * speed;
      innerRef.current.rotation.z += dt * 0.14 * speed;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y += dt * 0.18 * speed;
      wireRef.current.rotation.x -= dt * 0.1 * speed;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.2 * speed;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= dt * 0.17 * speed;
      ringBRef.current.rotation.y += dt * 0.09 * speed;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z -= dt * 0.12 * speed;
    }
    if (pulseRef.current && !reducedMotion) {
      const s = 1 + Math.sin(t * 2.1) * 0.06;
      pulseRef.current.scale.set(s, s, s);
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight position={[6, 5, 5]} intensity={2.2} color="#f5ede0" />
      <directionalLight position={[-6, -4, -3]} intensity={1.4} color="#6b9bff" />
      <pointLight position={[0, 0, 2.5]} intensity={1.1} color="#c8a97e" distance={8} />

      <Float
        speed={reducedMotion ? 0 : 1.35}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.32}
      >
        <group ref={rootRef} scale={0.96}>
          {/* Inner brushed obsidian core */}
          <mesh ref={innerRef}>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshStandardMaterial
              color="#141821"
              metalness={0.86}
              roughness={0.22}
              emissive="#1a2742"
              emissiveIntensity={0.35}
              flatShading
            />
          </mesh>

          {/* Subtle breathing inner nucleus */}
          <mesh ref={pulseRef}>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#c8a97e"
              metalness={0.9}
              roughness={0.18}
              emissive="#c8a97e"
              emissiveIntensity={0.55}
            />
          </mesh>

          {/* Architectural wireframe icosahedral cage */}
          <mesh ref={wireRef}>
            <icosahedronGeometry args={[1.48, 1]} />
            <meshBasicMaterial
              color="#d6dce5"
              wireframe
              transparent
              opacity={0.16}
            />
          </mesh>

          {/* Machined Titanium Gimbal Ring A */}
          <mesh ref={ringARef} rotation={[Math.PI * 0.34, 0.3, 0]}>
            <torusGeometry args={[2.02, 0.014, 16, 128]} />
            <meshStandardMaterial
              color="#c8a97e"
              metalness={0.92}
              roughness={0.24}
              transparent
              opacity={0.78}
            />
          </mesh>

          {/* Precision Steel Gimbal Ring B */}
          <mesh ref={ringBRef} rotation={[-Math.PI * 0.28, -0.5, 0.4]}>
            <torusGeometry args={[2.32, 0.012, 16, 128]} />
            <meshStandardMaterial
              color="#5b8def"
              metalness={0.8}
              roughness={0.28}
              emissive="#5b8def"
              emissiveIntensity={0.25}
              transparent
              opacity={0.62}
            />
          </mesh>

          {/* Outer Reference Halo */}
          <mesh ref={ringCRef} rotation={[Math.PI * 0.5, 0.14, 0]}>
            <torusGeometry args={[2.68, 0.006, 12, 128]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.14} />
          </mesh>

          {/* Distributed Node Constellation Links */}
          <lineSegments geometry={lineGeometry}>
            <lineBasicMaterial color="#a8b9d6" transparent opacity={0.2} />
          </lineSegments>

          {/* Orbiting Compute Nodes */}
          {nodePositions.map((pos, idx) => {
            const isPrimary = idx % 4 === 0;
            const isSignal = idx % 3 === 1;
            const color = isPrimary
              ? "#c8a97e"
              : isSignal
              ? "#5b8def"
              : "#d6dce5";
            return (
              <mesh key={idx} position={pos}>
                <octahedronGeometry args={[isPrimary ? 0.09 : 0.055, 0]} />
                <meshStandardMaterial
                  color={color}
                  metalness={0.8}
                  roughness={0.2}
                  emissive={color}
                  emissiveIntensity={isPrimary ? 0.65 : 0.35}
                />
              </mesh>
            );
          })}
        </group>
      </Float>

      {/* Atmospheric sparse particle field */}
      <points geometry={particleGeo}>
        <pointsMaterial
          size={0.028}
          color="#d6dce5"
          transparent
          opacity={0.38}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  if (contextLost) return <HeroFallback />;

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <CanvasErrorBoundary fallback={<HeroFallback />}>
        <Canvas
          camera={{ position: [0, 0, 7.2], fov: 42 }}
          dpr={[1, 1.75]}
          frameloop={inView ? "always" : "never"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            canvas.addEventListener(
              "webglcontextlost",
              (e) => {
                e.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
          aria-hidden="true"
        >
          <ComputationalCore reducedMotion={reducedMotion} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
