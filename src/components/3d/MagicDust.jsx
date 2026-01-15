import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const MagicDust = () => {
  const count = 60
  const mesh = useRef()
  
  
  const particles = useRef(new Array(count).fill(0).map(() => ({
      x: 0, y: 0, z: 0,
      vx: 0, vy: 0, vz: 0,
      life: 0 
  })))

  
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const vec = useMemo(() => new THREE.Vector3(), [])
  const dir = useMemo(() => new THREE.Vector3(), [])
  const pos = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    if (!mesh.current) return

    
    vec.set(state.pointer.x, state.pointer.y, 0.5)
    vec.unproject(state.camera)
    
   
    dir.copy(vec).sub(state.camera.position).normalize()
    
   
    const distance = (5 - state.camera.position.y) / dir.y
    
    
    let spawnX = 0, spawnY = 0, spawnZ = 0
    let shouldSpawn = false

    if (distance > 0) {
        pos.copy(state.camera.position).add(dir.multiplyScalar(distance))
        spawnX = pos.x
        spawnY = pos.y
        spawnZ = pos.z
        shouldSpawn = true
    }

    
    const spawnIndex = Math.floor(Math.random() * count)
    if (shouldSpawn && particles.current[spawnIndex].life <= 0) {
      particles.current[spawnIndex] = {
        x: spawnX, 
        y: spawnY, 
        z: spawnZ,
        
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: (Math.random() - 0.5) * 0.2,
        life: 1
      }
    }

    
    particles.current.forEach((p, i) => {
      if (p.life > 0) {
        p.life -= 0.03 
        p.x += p.vx
        p.y += p.vy
        p.z += p.vz

        dummy.position.set(p.x, p.y, p.z)
        
        
        const scale = p.life * 0.6 
        dummy.scale.set(scale, scale, scale)
        dummy.updateMatrix()
        
        mesh.current.setMatrixAt(i, dummy.matrix)
      } else {
        
        dummy.scale.set(0, 0, 0)
        dummy.updateMatrix()
        mesh.current.setMatrixAt(i, dummy.matrix)
      }
    })
    
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      
      <sphereGeometry args={[0.2, 8, 8]} /> 
      <meshBasicMaterial color="#ffffa0" transparent opacity={0.8} />
    </instancedMesh>
  )
}