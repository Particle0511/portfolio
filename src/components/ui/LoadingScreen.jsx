/* eslint-disable */
import { useProgress } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { Howler } from 'howler'

export const LoadingScreen = () => {
  const { progress } = useProgress()
  const { started, setStarted } = useStore()


  const isReady = progress === 100

  const handleStart = () => {
    
    if (Howler.ctx.state === 'suspended') {
      Howler.ctx.resume()
    }
    setStarted(true)
  }

  return (
    <motion.div
      className="loader-container"
      initial={{ opacity: 1 }}
      animate={{ opacity: started ? 0 : 1 }}
      transition={{ duration: 1.0 }}
      style={{ 
        position: 'fixed', 
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
      
        display: 'flex',        
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      
        backgroundImage: 'url(/textures/loader-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 1000,
        pointerEvents: started ? 'none' : 'auto' 
      }}
    >
     \
      <motion.img 
        src="/textures/loader-wheel.png" 
        alt="Loading..." 
        style={{
          width: '120px',    
          height: '120px',
          marginBottom: '40px'
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
      />
      
      
      {isReady ? (
        <button 
          onClick={handleStart}
          style={{
            padding: '15px 50px',
            fontSize: '1.8rem', 
           
            fontFamily: 'var(--font-pirate)', 
            textTransform: 'uppercase',
            letterSpacing: '2px',
            color: '#fff',
            background: '#5c4033', 
            border: '2px solid #d4af37', 
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 0 25px rgba(212, 175, 55, 0.6)',
            transition: 'transform 0.2s',
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          ENTER ISLAND
        </button>
      ) : (
        <div style={{ textAlign: 'center', width: '300px' }}>
        
          <div style={{
            width: '100%',
            height: '10px',
            background: 'rgba(0,0,0,0.2)', 
            borderRadius: '10px',
            overflow: 'hidden',
            marginBottom: '15px',
            border: '1px solid #5c4033'
          }}>
          
            <motion.div 
              style={{ 
                width: `${progress}%`,
                height: '100%',
                background: '#5c4033'
              }}
            />
          </div>
          
         
          <h2 style={{ 
            color: '#5c4033', 
            
            fontFamily: 'Georgia, "Times New Roman", serif', 
            fontSize: '2rem',
            fontWeight: 'bold',
            margin: 0
          }}>
            {Math.floor(progress)}%
          </h2>
        </div>
      )}
    </motion.div>
  )
}