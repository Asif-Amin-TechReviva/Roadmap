import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function SpinningBox(props) {
  const ref = useRef()
  useFrame((_state, delta) => {
    if (ref.current) ref.current.rotation.y += delta
  })
  return (
    <mesh ref={ref} {...props}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#1976d2" />
    </mesh>
  )
}

const Scene = () => (
  <>
    <ambientLight intensity={0.6} />
    <directionalLight position={[3, 3, 3]} intensity={1} />
    <SpinningBox position={[0, 0, 0]} />
    <OrbitControls />
  </>
)

const Canvas3D = () => (
  <Canvas className="r3f-canvas" style={{ width: '100%', height: '100%' }} camera={{ position: [2, 2, 2], fov: 60 }}>
    <Scene />
  </Canvas>
)

export default Canvas3D
