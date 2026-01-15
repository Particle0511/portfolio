import { useEffect, useRef } from 'react'
import { useStore } from '../../store/useStore'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Howl, Howler } from 'howler'

const clickSound = new Howl({ src: ['/audio/click.mp3'], volume: 0.5 })

const SONGS = [
  '/audio/song1.mp3',
  '/audio/song2.mp3',
  '/audio/song3.mp3'
]

export const Header = () => {
  
  const isMusicEnabled = useStore((state) => state.isMusicEnabled)
  const toggleMusic = useStore((state) => state.toggleMusic)
  const isDay = useStore((state) => state.isDay)
  const toggleDayNight = useStore((state) => state.toggleDayNight)
  const toggleMenu = useStore((state) => state.toggleMenu)
  
  const currentSongIndex = useStore((state) => state.currentSongIndex)
  const nextSong = useStore((state) => state.nextSong)

  const musicRef = useRef(null)
  const oceanRef = useRef(null)
  const windRef = useRef(null)

  
  useEffect(() => {
    oceanRef.current = new Howl({
      src: ['/audio/ocean.mp3'],
      loop: true, volume: 0.2, autoplay: true 
    })
    windRef.current = new Howl({
      src: ['/audio/wind.mp3'],
      loop: true, volume: 0.15, autoplay: true 
    })

    return () => {
      if (oceanRef.current) oceanRef.current.unload()
      if (windRef.current) windRef.current.unload()
    }
  }, [])

  
  useEffect(() => {
    
    if (musicRef.current) {
      musicRef.current.unload()
    }

    console.log(`🎵 Loading Song ${currentSongIndex + 1}: ${SONGS[currentSongIndex]}`)

    musicRef.current = new Howl({
      src: [SONGS[currentSongIndex]], 
      loop: false, 
      volume: 0.3, 
      html5: true, 
      autoplay: false,
      onend: () => {
        console.log("✅ Song finished. Playing next...")
        nextSong() 
      }
    })

    return () => {
      if (musicRef.current) musicRef.current.unload()
    }

  }, [currentSongIndex, nextSong]) 

  
  useEffect(() => {
    if (musicRef.current) {
      if (isMusicEnabled) {
       
        if (!musicRef.current.playing()) {
          musicRef.current.play()
        }
        musicRef.current.fade(0, 0.3, 1000) 
      } else {
        musicRef.current.fade(0.3, 0, 1000) 
        setTimeout(() => {
           if (musicRef.current) musicRef.current.pause()
        }, 1000)
      }
    }
  }, [isMusicEnabled, currentSongIndex]) 

  
  const playClick = () => {
    if (Howler.ctx.state === 'suspended') Howler.ctx.resume()
    clickSound.play()
    
    if (oceanRef.current && !oceanRef.current.playing()) oceanRef.current.play()
    if (windRef.current && !windRef.current.playing()) windRef.current.play()
  }

  const handleSoundClick = () => { playClick(); toggleMusic(); }
  const handleThemeClick = () => { playClick(); toggleDayNight(); }
  const handleMenuClick = () => { playClick(); toggleMenu(); }

  return (
    <>
      {/* LOGO */}
      <motion.div
        style={logoContainerStyle}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
      >
        <motion.img 
          src="/textures/logo.png" 
          alt="Logo"
          style={logoStyle}
          whileHover={{ scale: 1.1, rotate: 5, boxShadow: '0 0 20px rgba(62, 39, 35, 0.6)' }}
          whileTap={{ scale: 0.95 }}
        />
      </motion.div>

      {/* CONTROLS */}
      <div style={controlsContainerStyle}>
        
        {/* Sound Toggle */}
        <motion.button
          style={circularButtonStyle} 
          whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(255,255,255,0.8)' }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSoundClick}
        >
          <img 
            src="/textures/music.png" 
            alt="Music" 
            style={{...iconStyle, opacity: isMusicEnabled ? 1 : 0.5}} 
          />
        </motion.button>

        {/* Theme Toggle */}
        <motion.button
          style={circularButtonStyle}
          whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(255,255,255,0.8)' }}
          whileTap={{ scale: 0.9 }}
          onClick={handleThemeClick}
        >
          <img 
            src={isDay ? "/textures/day.png" : "/textures/night.png"} 
            alt="Theme" 
            style={iconStyle} 
          />
        </motion.button>

        {/* Menu Toggle */}
        <motion.button
          style={circularButtonStyle}
          whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(255,255,255,0.8)' }}
          whileTap={{ scale: 0.9 }}
          onClick={handleMenuClick}
        >
          <img 
            src="/textures/menu.png" 
            alt="Menu" 
            style={iconStyle} 
          />
        </motion.button>
      </div>
    </>
  )
}


const logoContainerStyle = {
  position: 'absolute', top: '30px', left: '40px', zIndex: 100, pointerEvents: 'auto'
}

const logoStyle = {
  width: '60px', height: '60px', objectFit: 'cover', borderRadius: '50%', 
  border: '4px solid #3e2723', boxShadow: '0 4px 10px rgba(0,0,0,0.3)', 
  cursor: 'pointer', backgroundColor: '#f5f5f5' 
}

const controlsContainerStyle = {
  position: 'absolute', top: '30px', right: '40px', display: 'flex', gap: '20px', 
  zIndex: 100, pointerEvents: 'auto'
}

const circularButtonStyle = {
  width: '60px',
  height: '60px',
  borderRadius: '50%',          
  backgroundColor: '#f5e6d3',   
  border: '4px solid #fff',     
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
  outline: 'none',
  padding: 0
}

const iconStyle = {
  width: '35px',  
  height: '35px', 
  objectFit: 'contain', 
  filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.2))'
}