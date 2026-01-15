import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import { useStore } from '../../store/useStore'

export const CinematicEffects = () => {
  const isDay = useStore((state) => state.isDay)

  return (
    // 🚀 PERFORMANCE FIX:
    // resolutionScale={0.75}: Renders effects at lower resolution (massive FPS boost).
    // multisampling={0}: Disables expensive anti-aliasing on the glow layer.
    <EffectComposer disableNormalPass resolutionScale={0.75} multisampling={0}>
      
      <Bloom 
        luminanceThreshold={isDay ? 0.9 : 0.8} 
        mipmapBlur 
        intensity={isDay ? 0.1 : 0.4} 
        radius={0.5} 
      />

      <Vignette 
        offset={0.3} 
        darkness={0.4} 
        eskil={false} 
      />

      {/* Noise is cheap, but keeping opacity low is good style */}
      <Noise opacity={0.02} /> 
    </EffectComposer>
  )
}