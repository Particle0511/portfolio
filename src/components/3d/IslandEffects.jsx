import { Sparkles } from '@react-three/drei'
import { useStore } from '../../store/useStore'

export const IslandEffects = () => {
  const isDay = useStore((state) => state.isDay)

  
  if (isDay) return null

  return (
    <>
     
      <Sparkles 
        count={40}            
        scale={[50, 12, 50]}  
        size={6}              
        speed={0.4}           
        opacity={1}
        color="#ffffa0"       
        position={[0, 5, 0]}  
      />
    </>
  )
}