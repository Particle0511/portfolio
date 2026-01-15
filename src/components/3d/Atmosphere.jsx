import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { useStore } from '../../store/useStore'

export const Atmosphere = () => {
  const isDay = useStore((state) => state.isDay)
  const groupRef = useRef()

  
  useFrame((state, delta) => {
    if (groupRef.current) {
 
      groupRef.current.rotation.y += delta * 0.01
      
      
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
     
      {isDay && (
        <Sparkles
          count={40}
          scale={[40, 20, 40]} 
          size={6}
          speed={0.4}     
          opacity={0.4}
          noise={0.2}     
          color="#ffffff"
          position={[0, 8, 0]} 
        />
      )}

      
      {!isDay && (
        <Sparkles
          count={60}
          scale={[30, 15, 30]}
          size={10}     
          speed={0.2}   
          opacity={0.8}
          noise={0.1}   
          color="#ffaa00"
          position={[0, 4, 0]}
        />
      )}
    </group>
  )
}