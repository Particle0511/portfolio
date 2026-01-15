import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'


const Bird = ({ position, speed, factor }) => {
  const birdRef = useRef()
  
  useFrame((state) => {
    if (!birdRef.current) return
    
    const t = state.clock.getElapsedTime() * speed
    birdRef.current.position.x = position[0] + Math.cos(t) * factor
    birdRef.current.position.z = position[2] + Math.sin(t) * factor
    birdRef.current.rotation.y = -t
    birdRef.current.position.y = position[1] + Math.sin(t * 2) * 0.5
  })

  return (
    <mesh ref={birdRef} scale={[0.5, 0.5, 0.5]}>
      <coneGeometry args={[0.2, 0.8, 4]} />
      <meshStandardMaterial color="#fff" />
    </mesh>
  )
}

export const Birds = () => {
  return (
    <group position={[0, 20, 0]}>
      <Bird position={[10, 2, 0]} speed={0.5} factor={15} />
      <Bird position={[-10, 4, 5]} speed={0.4} factor={20} />
      <Bird position={[0, -2, -10]} speed={0.6} factor={12} />
    </group>
  )
}