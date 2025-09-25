import React, { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'
import { a, useSpring } from '@react-spring/three'

const Plane = ({ args = [2, 1], color = '#90caf9', position = [0, 0, 0], label }) => (
  <group position={position}>
    <mesh>
      <planeGeometry args={args} />
      <meshStandardMaterial color={color} transparent opacity={0.85} />
    </mesh>
    {label && (
      <Text position={[0, 0, 0.01]} fontSize={0.25} color="#0d47a1" anchorX="center" anchorY="middle">
        {label}
      </Text>
    )}
  </group>
)

const Arrow = ({ from = [-1, 0, 0], to = [1, 0, 0], color = '#ff7043' }) => {
  const dir = useMemo(() => [to[0] - from[0], to[1] - from[1], to[2] - from[2]], [from, to])
  const length = Math.sqrt(dir[0] ** 2 + dir[1] ** 2 + dir[2] ** 2)
  const angle = Math.atan2(dir[0], dir[2])
  return (
    <group position={from} rotation={[0, angle, 0]}>
      <mesh position={[0, 0, length / 2]}>
        <cylinderGeometry args={[0.03, 0.03, length - 0.25, 12]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0, length - 0.15]}>
        <coneGeometry args={[0.12, 0.25, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  )
}

const PulseBox = ({ color = '#1976d2', label = 'Input', position = [0, 0, 0] }) => {
  const { scale } = useSpring({ from: { scale: 1 }, to: async (next) => {
    while (1) {
      await next({ scale: 1.06 })
      await next({ scale: 1 })
    }
  }, config: { tension: 120, friction: 14 } })
  return (
    <a.group position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[1, 0.25, 0.6]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <Text position={[0, 0.25, 0]} fontSize={0.18} color="white" anchorX="center" anchorY="bottom">
        {label}
      </Text>
    </a.group>
  )
}

const StructureScene = () => (
  <>
    <ambientLight intensity={0.7} />
    <directionalLight position={[3, 4, 2]} intensity={1} />
    <Plane position={[0, 0.6, 0]} args={[2.2, 0.7]} color="#ffe082" label="<head> metadata" />
    <Plane position={[0, -0.4, 0]} args={[2.2, 1.6]} color="#c5e1a5" label="<body> content" />
  </>
)

const LinksScene = () => {
  const { t } = useSpring({ from: { t: -0.6 }, to: async (next) => { while (1) { await next({ t: 0.6 }) ; await next({ t: -0.6 }) }}, config: { duration: 1500 } })
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 2]} intensity={1} />
      <Plane position={[-1.2, 0, 0]} args={[1.2, 0.8]} color="#bbdefb" label="Page A" />
      <Plane position={[1.2, 0, 0]} args={[1.2, 0.8]} color="#bbdefb" label="Page B" />
      <Arrow from={[-0.6, 0, 0.05]} to={[0.6, 0, 0.05]} />
      <a.mesh position-x={t} position-y={0.0} position-z={0.08}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ff7043" />
      </a.mesh>
      <Text position={[0, 0.35, 0.06]} fontSize={0.2} color="#ff7043" anchorX="center" anchorY="bottom">
        &lt;a&gt; Link
      </Text>
    </>
  )
}

const FormsScene = () => (
  <>
    <ambientLight intensity={0.7} />
    <directionalLight position={[3, 4, 2]} intensity={1} />
    <Plane position={[0, 0, 0]} args={[2.6, 1.6]} color="#e1f5fe" label="<form>" />
    <PulseBox position={[0, 0.35, 0.02]} label="Label + Input" color="#1976d2" />
    <PulseBox position={[0, -0.05, 0.02]} label="Select" color="#0288d1" />
    <PulseBox position={[0, -0.45, 0.02]} label="Submit" color="#01579b" />
  </>
)

const SemanticsScene = () => (
  <>
    <ambientLight intensity={0.7} />
    <directionalLight position={[3, 4, 2]} intensity={1} />
    <Plane position={[0, 0.9, 0]} args={[2.8, 0.4]} color="#ffe082" label="<header>" />
    <Plane position={[0, 0.4, 0]} args={[2.8, 0.4]} color="#ffcc80" label="<nav>" />
    <Plane position={[0, -0.2, 0]} args={[2.8, 1.2]} color="#c5e1a5" label="<main>" />
    <Plane position={[0, -1.0, 0]} args={[2.8, 0.3]} color="#b0bec5" label="<footer>" />
  </>
)

const TablesScene = () => {
  const { y } = useSpring({ from: { y: 0.4 }, to: async (next) => { while (1) { await next({ y: -0.8 }); await next({ y: 0.4 }); } }, config: { duration: 1800 } })
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 2]} intensity={1} />
      {[-0.6, 0, 0.6].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <Plane args={[0.8, 0.3]} color="#b3e5fc" label={i === 0 ? '<th>' : '<td>'} />
          <Plane position={[0, -0.4, 0]} args={[0.8, 0.3]} color="#e3f2fd" label={i === 0 ? '<th>' : '<td>'} />
          <Plane position={[0, -0.8, 0]} args={[0.8, 0.3]} color="#e3f2fd" label={i === 0 ? '<th>' : '<td>'} />
        </group>
      ))}
      {/* scanning highlight */}
      <a.mesh position-y={y} position-x={0} position-z={0.05}>
        <planeGeometry args={[2.6, 0.32]} />
        <meshStandardMaterial color="#fff59d" transparent opacity={0.45} />
      </a.mesh>
    </>
  )
}

const ListScene = () => {
  const { y } = useSpring({ from: { y: 0 }, to: async (next) => { while (1) { await next({ y: -0.2 }); await next({ y: 0 }); } }, config: { tension: 120, friction: 12 } })
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 2]} intensity={1} />
      <Plane position={[-0.6, 0.2, 0]} args={[1.6, 0.3]} color="#e3f2fd" label="• Item" />
      <a.group position={[0.0, -0.2, 0]}>
        <Plane position={[-0.2, 0.2, 0]} args={[1.3, 0.3]} color="#e3f2fd" label="• Subitem" />
        <a.group position-x={y}>
          <Plane position={[0.2, -0.2, 0]} args={[1.1, 0.3]} color="#e3f2fd" label="• Subitem" />
        </a.group>
      </a.group>
    </>
  )
}

const MediaScene = () => {
  const { s } = useSpring({ from: { s: 0.9 }, to: async (next) => { while (1) { await next({ s: 1.2 }); await next({ s: 0.9 }); } }, config: { tension: 90, friction: 10 } })
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 2]} intensity={1} />
      <a.mesh scale-x={s} scale-y={s}>
        <planeGeometry args={[1.7, 1]} />
        <meshStandardMaterial color="#bbdefb" />
      </a.mesh>
      <Text position={[0, -0.7, 0]} fontSize={0.2} color="#0d47a1" anchorX="center" anchorY="middle">srcset → sizes</Text>
    </>
  )
}

const topicToScene = {
  structure: StructureScene,
  intro: StructureScene,
  links: LinksScene,
  forms: FormsScene,
  semantics: SemanticsScene,
  tables: TablesScene,
  lists: ListScene,
  media: MediaScene,
}

const FallbackScene = ({ title }) => (
  <>
    <ambientLight intensity={0.7} />
    <directionalLight position={[3, 4, 2]} intensity={1} />
    <Text position={[0, 0, 0]} fontSize={0.35} color="#1976d2" anchorX="center" anchorY="middle">
      {title}
    </Text>
  </>
)

export const HtmlTopicDemo = ({ topic }) => {
  const Scene = topicToScene[topic?.id] || (() => <FallbackScene title={topic?.title} />)
  return (
    <Canvas className="r3f-canvas" style={{ width: '100%', height: '100%' }} camera={{ position: [2.2, 2.2, 3.2], fov: 55 }}>
      <Scene />
      <OrbitControls enablePan enableRotate enableZoom />
    </Canvas>
  )
}

export default HtmlTopicDemo
