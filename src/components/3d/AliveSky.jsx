import { Float, Sparkles } from '@react-three/drei' 
import { useStore } from '../../store/useStore'

export const AliveSky = () => {
  const isDay = useStore((state) => state.isDay)

  

  return (
    <group>
      

      
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Sparkles 
          count={50} 
          scale={[100, 50, 100]} 
          size={4} 
          speed={0.4} 
          opacity={0.5} 
          color={isDay ? "#fff" : "#4daee3"} 
        />
      </Float>
    </group>
  )
}