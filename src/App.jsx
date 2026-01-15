import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Experience } from './components/3d/Experience'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { useStore } from './store/useStore'

import { Header } from './components/ui/Header'
import { OverlayManager } from './components/ui/OverlayManager'
import { MenuSidebar } from './components/ui/MenuSidebar'
import { ContactButton } from './components/ui/ContactButton' 

function App() {
  const started = useStore((state) => state.started)

  return (
    <>
      
      <LoadingScreen />

      
      <div className="ui-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
        {started && (
          <>
            <Header />          
            <OverlayManager />  
            <MenuSidebar />     
            <ContactButton /> 
          </>
        )}
      </div>

      
      <Canvas 
        shadows 
       
        dpr={[1, 1.5]} 
        
        
        gl={{ powerPreference: "high-performance", antialias: false }}
        
        camera={{ position: [0, 0, 8], fov: 42 }}
      >
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>
    </>
  )
}

export default App