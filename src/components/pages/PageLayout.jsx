// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { Howl } from 'howler'
import { useEffect } from 'react'

const openSound = new Howl({ src: ['/audio/map-open.mp3'], volume: 0.4 })
const closeSound = new Howl({ src: ['/audio/click.mp3'], volume: 0.5 })

export const PageLayout = ({ children, title, onCustomClose }) => {
  const setPage = useStore((state) => state.setPage)

  useEffect(() => {
    openSound.play()
  }, [])

  const handleClose = (e) => {
    if (e) e.stopPropagation()
    closeSound.play()
    
    if (onCustomClose) {
      onCustomClose()
    } else {
      setPage(null)
    }
  }

  return (
    
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0.3, duration: 0.5 } }} 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 50,
        background: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(2px)',
        pointerEvents: 'auto' 
      }}
      onClick={handleClose}
    >
      
      
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: '80vh', opacity: 1 }} 
        
        
        exit={{ height: 0, opacity: 0, transition: { duration: 0.5, ease: "easeIn" } }}
        
        transition={{ duration: 0.8, ease: "easeInOut" }}
        
        onClick={(e) => e.stopPropagation()} 
        style={{
          width: '90%',
          maxWidth: '1000px',
          backgroundImage: 'url("/textures/ui-scroll-bg.png")', 
          backgroundSize: '100% 100%',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '25px 100px 50px', 
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          overflow: 'hidden' 
        }}
      >
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '35px',   
            right: '50px', 
            background: 'transparent',
            border: 'none',
            fontFamily: 'var(--font-pirate)',
            fontSize: '2.5rem',
            color: '#3e2723',
            cursor: 'pointer',
            zIndex: 100, 
            transition: 'transform 0.2s',
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.2)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          {onCustomClose ? '←' : 'X'}
        </button>

        <h1 style={{
          fontFamily: 'var(--font-pirate)',
          fontSize: '3.5rem',
          color: '#5c4033',
          margin: '0 0 15px 0', 
          textAlign: 'center',
          textShadow: '0px 1px 1px rgba(255,255,255,0.5)',
          flexShrink: 0 
        }}>
          {title}
        </h1>

        <div style={{
          width: '100%',
          flex: 1, 
          overflow: 'hidden', 
          position: 'relative'
        }}>
          {children}
        </div>

      </motion.div>
    </motion.div>
  )
}