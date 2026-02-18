import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars } from '@react-three/drei'

export default function ArenaScene() {
  return (
    <Canvas
      camera={{ position: [0, 8, 20], fov: 60 }}
      shadows
    >
      {/* Environment & atmosphere */}
      <Stars radius={100} depth={50} count={3000} />
      <Environment preset="night" />
      <ambientLight intensity={0.3} />
      <pointLight
        position={[0, 10, 0]}
        intensity={2}
        color="#e8ff3c"
        castShadow
      />

      {/* Arena floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[15, 64]} />
        <meshStandardMaterial
          color="#0d1422"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Team Alpha Podium (left) */}
      <TeamPodium position={[-6, 0, 0]} color="#e8ff3c" />

      {/* Team Beta Podium (right) */}
      <TeamPodium position={[6, 0, 0]} color="#3cffe8" />

      {/* Floating judge hologram */}
      <JudgeHologram position={[0, 4, -2]} />

      {/* 3D Scoreboard */}
      <ScorePanel position={[0, 8, -10]} />

      <OrbitControls
        enablePan={false}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={10}
        maxDistance={35}
      />
    </Canvas>
  )
}