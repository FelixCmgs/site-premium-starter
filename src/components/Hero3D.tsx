'use client';
import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment, Float, ContactShadows, MeshDistortMaterial, Sparkles, useGLTF,
} from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from 'motion/react';
import { business } from '@/config/business';

function Blob({ color }: { color: string }) {
  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh>
        <icosahedronGeometry args={[1.4, 64]} />
        <MeshDistortMaterial color={color} roughness={0.15} metalness={0.6} distort={0.35} speed={1.8} />
      </mesh>
    </Float>
  );
}

function Product({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const ref = useRef<THREE.Group>(null);
  // Suit doucement la souris : effet "vitrine" premium
  useFrame(({ pointer }, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, pointer.x * 0.6, 4, delta);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -pointer.y * 0.3, 4, delta);
  });
  return (
    <Float speed={1} floatIntensity={0.6}>
      <group ref={ref}><primitive object={scene} /></group>
    </Float>
  );
}

export default function Hero3D() {
  const reduce = useReducedMotion();
  const { hero3d, modelUrl, palette } = business;

  if (reduce) return null; // le texte du héros reste seul, sans mouvement

  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[3, 4, 5]} intensity={1.2} />
          {hero3d === 'blob' && <Blob color={palette.accent} />}
          {hero3d === 'product' && modelUrl && <Product url={modelUrl} />}
          {hero3d === 'particles' && (
            <Sparkles count={400} scale={[10, 6, 6]} size={2.5} speed={0.4} color={palette.accent} />
          )}
          <ContactShadows position={[0, -1.8, 0]} opacity={0.4} blur={2.5} scale={10} />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
