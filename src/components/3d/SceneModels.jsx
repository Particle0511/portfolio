import { useGLTF } from '@react-three/drei'
import { useStore } from '../../store/useStore'
import { Howl } from 'howler'


useGLTF.preload('/models/island.glb')
useGLTF.preload('/models/chest.glb')
useGLTF.preload('/models/toolbox.glb')
useGLTF.preload('/models/bottle.glb')
useGLTF.preload('/models/clipboard.glb')
useGLTF.preload('/models/ukulele.glb')
useGLTF.preload('/models/radio.glb')
useGLTF.preload('/models/coconut.glb')


const clickSound = new Howl({ src: ['/audio/click.mp3'], volume: 0.5 })
const radioStatic = new Howl({ src: ['/audio/click.mp3'], volume: 0.4, rate: 1.5 }) 


const ClickableModel = ({ scene, pageName, onClick, position = [0, 0, 0] }) => {
  const setPage = useStore((state) => state.setPage)

  return (
    <primitive 
      object={scene} 
      position={position} 
      
      
      onClick={(e) => {
        e.stopPropagation() 
        
        if (onClick) {
          
          onClick()
        } else {
         
          clickSound.play()
          console.log(`📂 Opening Page: ${pageName}`)
          setPage(pageName)
        }
      }}
      
      
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'auto'}
    />
  )
}

export const SceneModels = () => {
 
  const { scene: islandScene } = useGLTF('/models/island.glb')
  
  
  const chest = useGLTF('/models/chest.glb')
  const toolbox = useGLTF('/models/toolbox.glb')
  const bottle = useGLTF('/models/bottle.glb')
  const clipboard = useGLTF('/models/clipboard.glb')
  const ukulele = useGLTF('/models/ukulele.glb')
  const radio = useGLTF('/models/radio.glb')
  const coconut = useGLTF('/models/coconut.glb')

  
  const nextSong = useStore((state) => state.nextSong)

  return (
    <group position={[0, 0, 0]}>
      
      <primitive object={islandScene} />
      
     
      <ClickableModel scene={chest.scene} pageName="projects" />
      <ClickableModel scene={toolbox.scene} pageName="skills" />
      <ClickableModel scene={bottle.scene} pageName="achievements" />
      <ClickableModel scene={clipboard.scene} pageName="about" />
      <ClickableModel scene={ukulele.scene} pageName="interests" />
      <ClickableModel scene={coconut.scene} pageName="socials" />

      
      <ClickableModel 
        scene={radio.scene} 
        pageName="music" 
        onClick={() => {
          console.log("📻 Tuning Radio -> Next Song")
          radioStatic.play() 
          nextSong()         
        }}
      />
    </group>
  )
}