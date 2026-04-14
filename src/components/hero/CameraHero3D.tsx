"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox, Text } from "@react-three/drei";
import { motion } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useCameraStore } from "@/store/useCameraStore";

function CameraBody() {
  const bodyRef = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Mesh>(null);
  const shutterPulse = useCameraStore((state) => state.shutterPulse);
  const model = useCameraStore((state) => state.selectedModel);

  const modelTint = useMemo(() => {
    switch (model) {
      case "Now":
        return "#f3f2ea";
      case "600":
        return "#eae6ff";
      case "Wide":
        return "#dce9ff";
      default:
        return "#f5f6f8";
    }
  }, [model]);

  useFrame(({ clock }) => {
    if (!bodyRef.current || !lensRef.current) return;

    const t = clock.getElapsedTime();
    bodyRef.current.position.y = Math.sin(t * 1.1) * 0.09;
    bodyRef.current.rotation.y = Math.sin(t * 0.6) * 0.087;
    bodyRef.current.rotation.x = Math.sin(t * 0.5) * 0.03;

    lensRef.current.rotation.z += 0.01;
    const pulse = 1 + Math.sin((t + shutterPulse) * 6) * 0.02;
    lensRef.current.scale.setScalar(pulse);
  });

  return (
    <group ref={bodyRef}>
      <RoundedBox args={[3.25, 2.45, 1.2]} radius={0.24}>
        <meshStandardMaterial color={modelTint} roughness={0.75} metalness={0.06} />
      </RoundedBox>
      <mesh position={[0, -0.12, 0.73]} ref={lensRef}>
        <cylinderGeometry args={[0.86, 0.86, 0.52, 64]} />
        <meshStandardMaterial color="#f8f9fb" roughness={0.6} metalness={0.15} />
      </mesh>
      <mesh position={[0, -0.12, 1.03]}>
        <cylinderGeometry args={[0.45, 0.45, 0.2, 64]} />
        <meshStandardMaterial color="#f4f6fa" roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.12, 1.14]}>
        <circleGeometry args={[0.24, 64]} />
        <meshStandardMaterial color="#101218" roughness={0.2} metalness={0.25} />
      </mesh>
      <mesh position={[0, -0.12, 1.16]}>
        <circleGeometry args={[0.11, 64]} />
        <meshStandardMaterial color="#1e2432" roughness={0.2} metalness={0.5} />
      </mesh>

      <group position={[-1, 0.62, 0.79]}>
        <RoundedBox args={[0.48, 0.8, 0.24]} radius={0.07}>
          <meshStandardMaterial color="#f7f7ef" emissive="#f7e4a0" emissiveIntensity={0.08} />
        </RoundedBox>
      </group>
      <mesh position={[-1.16, -0.34, 0.82]}>
        <cylinderGeometry args={[0.18, 0.18, 0.12, 24]} />
        <meshStandardMaterial color="#eceef2" />
      </mesh>
      <mesh position={[-1.55, 0.43, 0.78]}>
        <boxGeometry args={[0.16, 0.2, 0.12]} />
        <meshStandardMaterial color="#a7adb8" />
      </mesh>
      <mesh position={[0.95, 0.35, 0.82]}>
        <cylinderGeometry args={[0.12, 0.12, 0.06, 20]} />
        <meshStandardMaterial color="#2f3338" />
      </mesh>
      <mesh position={[0.95, 0.08, 0.82]}>
        <cylinderGeometry args={[0.08, 0.08, 0.05, 20]} />
        <meshStandardMaterial color="#6f7680" />
      </mesh>
      <Text position={[1.05, 0.82, 0.74]} fontSize={0.21} color="#8d939c" anchorX="left" anchorY="middle">
        instax
      </Text>
      <Text position={[1.05, 0.58, 0.74]} fontSize={0.13} color="#9ca2ab" anchorX="left" anchorY="middle">
        mini 9
      </Text>
    </group>
  );
}

export function CameraHero3D() {
  return (
    <motion.div
      initial={{ y: -24, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 14 }}
      className="h-[360px] w-full"
    >
      <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }}>
        <color attach="background" args={["#b4ccee"]} />
        <ambientLight intensity={0.68} />
        <directionalLight position={[2, 4, 3]} intensity={1.15} />
        <directionalLight position={[-3, 2, 4]} intensity={0.6} color="#f3dce7" />
        <pointLight position={[0, 1, 3]} intensity={0.45} color="#ffffff" />
        <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
          <CameraBody />
        </Float>
        <ContactShadows position={[0, -1.6, 0]} opacity={0.35} scale={8} blur={2.2} far={3.2} />
      </Canvas>
    </motion.div>
  );
}
