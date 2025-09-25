import React, { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'

const Tile = ({ position, title, active, onClick }) => (
  <group position={position} onClick={onClick}>
    <mesh>
      <boxGeometry args={[1.2, 0.2, 1.2]} />
      <meshStandardMaterial color={active ? '#ff7043' : '#1976d2'} />
    </mesh>
    <Text
      position={[0, 0.25, 0]}
      fontSize={0.22}
      color={active ? 'black' : 'white'}
      anchorX="center"
      anchorY="bottom"
      maxWidth={1.4}
    >
      {title}
    </Text>
  </group>
)

export const HtmlTopicsScene = ({ topics, selectedId, onSelect }) => {
  const positions = useMemo(() => {
    // Arrange tiles in a grid
    const cols = 4
    const gap = 1.6
    return topics.map((_, i) => {
      const x = (i % cols) - (cols - 1) / 2
      const z = -Math.floor(i / cols)
      return [x * gap, 0, z * gap]
    })
  }, [topics])

  return (
    <Canvas className="r3f-canvas" style={{ width: '100%', height: '100%' }} camera={{ position: [4, 4, 6], fov: 55 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 2]} intensity={1} />
      {topics.map((t, i) => (
        <Tile
          key={t.id}
          position={positions[i]}
          title={t.title}
          active={t.id === selectedId}
          onClick={() => onSelect?.(t)}
        />
      ))}
      <OrbitControls enablePan enableRotate enableZoom />
    </Canvas>
  )
}

export default HtmlTopicsScene

