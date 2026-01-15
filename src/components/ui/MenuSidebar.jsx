import { useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { Howl } from 'howler'

const clickSound = new Howl({ src: ['/audio/click.mp3'], volume: 0.5 })
const paperSound = new Howl({ src: ['/audio/map-open.mp3'], volume: 0.3 })

export const MenuSidebar = () => {
  const isMenuOpen = useStore((state) => state.isMenuOpen)
  const toggleMenu = useStore((state) => state.toggleMenu)
  const setPage = useStore((state) => state.setPage)

  useEffect(() => {
    if (isMenuOpen) paperSound.play()
  }, [isMenuOpen])

  const handleNavigation = (pageId) => {
    clickSound.play()
    console.log("Navigating to:", pageId) 
    setPage(pageId)  
    toggleMenu()      
  }

  const menuItems = [
    { label: 'ABOUT ME', id: 'about' },
    { label: 'PROJECTS', id: 'projects' },
    { label: 'SKILLS', id: 'skills' },
    { label: 'ACHIEVEMENTS', id: 'achievements' },
    { label: 'INTERESTS', id: 'interests' },
    { label: 'SOCIALS', id: 'socials' },
  ]

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleMenu}
            style={backdropStyle}
          />

          
          <motion.div
            initial={{ x: '100%' }} 
            animate={{ x: 0 }}      
            exit={{ x: '100%' }}    
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={sidebarStyle}
          >
            
            
            <button onClick={toggleMenu} style={closeButtonStyle}>
              X
            </button>

            
            <h1 style={titleStyle}>MENU</h1>

           
            <div style={listContainerStyle}>
              {menuItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  style={menuItemStyle}
                  whileHover={{ 
                    scale: 1.05, 
                    backgroundColor: 'rgba(92, 64, 51, 0.1)', 
                    borderColor: '#8b6c42' 
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}



const backdropStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'rgba(0, 0, 0, 0.4)', 
  zIndex: 199,
 
  pointerEvents: 'auto' 
}

const sidebarStyle = {
  position: 'absolute',
  top: 0,
  right: 0,
  width: '320px', 
  height: '100%',
  
  
  backgroundImage: 'url("/textures/ui-scroll-bg.png")', 
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  borderLeft: '4px solid #3e2723', 
  boxShadow: '-10px 0 30px rgba(0,0,0,0.5)', 
  
  zIndex: 200, 
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '80px 20px 40px', 
  boxSizing: 'border-box',
  

  pointerEvents: 'auto' 
}

const closeButtonStyle = {
  position: 'absolute',
  top: '20px',
  right: '25px',
  background: 'transparent',
  border: 'none',
  fontFamily: 'var(--font-pirate)',
  fontSize: '2rem',
  color: '#3e2723',
  cursor: 'pointer',
  transition: 'transform 0.2s',
  zIndex: 201 
}

const titleStyle = {
  fontFamily: 'var(--font-pirate)',
  fontSize: '3.5rem',
  color: '#3e2723',
  marginBottom: '40px',
  textShadow: '0 2px 0 rgba(255,255,255,0.3)',
  letterSpacing: '2px'
}

const listContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px', 
  width: '100%',
  alignItems: 'center'
}

const menuItemStyle = {
  width: '90%',
  padding: '12px 0',
  fontFamily: 'var(--font-pirate)',
  fontSize: '1.6rem',
  color: '#3e2723', 
  background: 'transparent',
  border: '3px solid #3e2723', 
  borderRadius: '8px', 
  cursor: 'pointer',
  outline: 'none',
  transition: 'all 0.2s'
}