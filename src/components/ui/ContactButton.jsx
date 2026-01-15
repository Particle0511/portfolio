// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { Howl } from 'howler'

const clickSound = new Howl({ src: ['/audio/click.mp3'], volume: 0.5 })

export const ContactButton = () => {
  const setPage = useStore((state) => state.setPage)

  const handleClick = () => {
    clickSound.play()
    setPage('contact') 
  }

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, rotate: 180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 1, type: 'spring' }} 
      whileHover={{ 
        scale: 1.1, 
        rotate: 10,
        boxShadow: '0 0 15px rgba(255, 255, 255, 0.6)' 
      }}
      whileTap={{ scale: 0.9 }}
      style={buttonStyle}
    >
      <img 
        src="/textures/contact.png" 
        alt="Contact Me" 
        style={iconStyle}
      />
    </motion.button>
  )
}


const buttonStyle = {
  position: 'absolute',
  bottom: '30px',
  right: '40px',
  
  width: '80px', 
  height: '80px',
  
  
  backgroundColor: '#f5e6d3', 
  border: '4px solid #fff',   
  borderRadius: '50%',       
  boxShadow: '0 6px 12px rgba(0,0,0,0.4)', 
  

  pointerEvents: 'auto',      
  cursor: 'pointer',
  
  zIndex: 100, 
  outline: 'none',
  padding: '12px', 
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}

const iconStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'contain',
}