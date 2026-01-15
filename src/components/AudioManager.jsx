import { useEffect, useRef } from 'react'
import { Howl, Howler } from 'howler'
import { useStore } from '../store/useStore'

export const AudioManager = () => {
  const { started, currentSongIndex, isMusicEnabled, nextSong } = useStore()

  
  const playlist = [
    '/audio/song1.mp3',
    '/audio/song2.mp3',
    '/audio/song3.mp3'
  ]

  const bgMusic = useRef(null)
  const oceanAmbience = useRef(null)
  const windAmbience = useRef(null)

  
  useEffect(() => {
    oceanAmbience.current = new Howl({
      src: ['/audio/ocean.mp3'],
      loop: true,
      volume: 0.4,
    })

    windAmbience.current = new Howl({
      src: ['/audio/wind.mp3'],
      loop: true,
      volume: 0.15,
    })

    return () => {
      if (oceanAmbience.current) oceanAmbience.current.unload()
      if (windAmbience.current) windAmbience.current.unload()
    }
  }, [])

  
  useEffect(() => {
    const oldSound = bgMusic.current

   
    if (oldSound) {
      oldSound.fade(0.3, 0, 1000)
      setTimeout(() => oldSound.unload(), 1000)
    }

    
    if (isMusicEnabled) {
      const track = playlist[currentSongIndex]
      
      const newSound = new Howl({
        src: [track],
        html5: true,
        volume: 0, 
        onend: () => {
          nextSong() 
        }
      })

      bgMusic.current = newSound

      if (started) {
        newSound.play()
        newSound.fade(0, 0.3, 2000) 
      }
    } else {
      bgMusic.current = null 
    }

    return () => {
      if (oldSound) oldSound.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSongIndex, isMusicEnabled, started]) 

  
  useEffect(() => {
    if (!started) return

    if (Howler.ctx.state === 'suspended') {
      Howler.ctx.resume()
    }

    if (oceanAmbience.current && !oceanAmbience.current.playing()) oceanAmbience.current.play()
    if (windAmbience.current && !windAmbience.current.playing()) windAmbience.current.play()
    
    
    if (bgMusic.current && !bgMusic.current.playing() && isMusicEnabled) {
      bgMusic.current.play()
      bgMusic.current.fade(0, 0.3, 2000)
    }
  }, [started, isMusicEnabled])

  return null
}