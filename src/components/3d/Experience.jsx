import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, MeshDistortMaterial, SpotLight } from '@react-three/drei'
import { SceneModels } from './SceneModels'
import { Atmosphere } from './Atmosphere' 
import { IslandEffects } from './IslandEffects'
import { CinematicEffects } from './CinematicEffects'
import { AliveSky } from './AliveSky'
import { useStore } from '../../store/useStore'
import * as THREE from 'three'

import { Birds } from './Birds'
import { MagicDust } from './MagicDust'

export const Experience = () => {
  const isDay = useStore((state) => state.isDay)
  const islandGroup = useRef()

  const bgColor = isDay ? '#4daee3' : '#050c18'
  const waterColor = isDay ? '#4daee3' : '#050c18'

  
  useFrame((state) => {
    if (islandGroup.current) {
      const x = state.pointer.x
      const y = state.pointer.y
      const targetX = y * 0.01 
      const targetY = x * 0.01 
      islandGroup.current.rotation.x = THREE.MathUtils.lerp(islandGroup.current.rotation.x, targetX, 0.05)
      islandGroup.current.rotation.y = THREE.MathUtils.lerp(islandGroup.current.rotation.y, targetY, 0.05)
    }
  })

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 30, 250]} />

      <CinematicEffects />
      <Atmosphere />
      <AliveSky />
      <IslandEffects />
      
     
      {isDay && <Birds />}

      
      <MagicDust />

      <OrbitControls 
        enablePan={false} 
        enableRotate={false}
        autoRotate={false}
        enableZoom={true}     
        minDistance={20}   
        maxDistance={72}
        target={[0, 0, 0]}
      />

      <PerspectiveCamera 
        makeDefault 
        position={[31.08, 42.87, -39.59]} 
        fov={45} 
      />

      <ambientLight intensity={isDay ? 1.0 : 0.2} />
      
      
      {isDay && (
        <SpotLight
          position={[10, 40, 10]} 
          angle={0.5}
          attenuation={15}
          anglePower={5} 
          intensity={5}
          color="#ffffee"
          opacity={0.5} 
          volumetric 
          debug={false} 
        />
      )}
      
      <directionalLight 
        position={[10, 20, 10]} 
        intensity={isDay ? 2.5 : 0} 
        color={isDay ? '#fff' : '#aac'} 
        castShadow
      />

     
      {!isDay && (
        <>
          <spotLight 
            position={[10, 15, 10]} 
            angle={0.6}
            penumbra={1}
            intensity={2} 
            castShadow
            color="#a2dbf2"
          />
          <pointLight 
            position={[0, 5, 0]} 
            intensity={1.5}       
            distance={25}         
            decay={2}
            color="#87CEEB"       
          />
        </>
      )}

      <Environment 
        files={isDay ? '/textures/day.exr' : '/textures/night.exr'} 
        background={false} 
      />

      
      <group ref={islandGroup}>
        <SceneModels />
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[10000, 10000, 32, 32]} />
        <MeshDistortMaterial 
          color={waterColor}
          speed={2}       
          distort={0.25}    
          radius={1}
          roughness={0.2}
        />
      </mesh>
    </>
  )
}