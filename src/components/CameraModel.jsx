'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage, useGLTF } from '@react-three/drei'

function Model({ url }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} scale={1.8} />
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1.5, 1, 0.5]} />
      <meshStandardMaterial color="#f9d56e" />
    </mesh>
  )
}

export default function CameraModel({ modelPath }) {
  return (
    <div style={{ width: '100%', height: '320px', background: 'transparent' }}>
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 3, 2]} intensity={0.7} />
        <Suspense fallback={<LoadingFallback />}>
          <Stage environment="city" intensity={0.6}>
            <Model url={modelPath} />
          </Stage>
          <OrbitControls
            autoRotate
            autoRotateSpeed={1.5}
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.8}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
