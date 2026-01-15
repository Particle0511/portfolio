import { PageLayout } from './PageLayout'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

export const Interests = () => {
  
  const interests = [
    { label: 'TENNIS', video: '/placeholders/int-tennis.mp4' },
    { label: 'BADMINTON', video: '/placeholders/int-badminton.mp4' },
    { label: 'FORMULA ONE', video: '/placeholders/int-f1.mp4' },
    { label: 'GAMING', video: '/placeholders/int-gaming.mp4' }
  ]

  return (
    <PageLayout title="INTERESTS">
      <div 
        className="custom-scroll-text" 
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
         
          justifyContent: 'flex-start', 
          width: '100%',
          height: '100%',
          paddingTop: '30px', 
          paddingBottom: '40px', 
          overflowY: 'auto',
          overflowX: 'hidden'
      }}>
        
        
        <div style={gridStyle}>
          {interests.map((item, index) => (
            <div key={index} style={itemContainerStyle}>
              
              
              <motion.div 
                whileHover={{ scale: 1.05, boxShadow: '0 15px 30px rgba(0,0,0,0.4)' }}
                style={videoFrameStyle}
              >
                <video 
                  src={item.video} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  style={videoStyle}
                />
                
                <div style={glassOverlayStyle} />
              </motion.div>

             
              <h2 style={labelStyle}>{item.label}</h2>
              
            </div>
          ))}
        </div>

      </div>
    </PageLayout>
  )
}



const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)', 
  gap: '40px 60px', 
  width: '90%',
  maxWidth: '800px',
  justifyItems: 'center',
  paddingBottom: '20px' 
}

const itemContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '15px'
}


const videoFrameStyle = {
  width: '280px',
  height: '160px', 
  position: 'relative',
  borderRadius: '20px',
  overflow: 'hidden',
  
 
  border: '4px solid #5c4033', 
  boxShadow: `
    0 0 0 5px #8b6c42,   /* Brown Outer Ring */
    0 0 0 7px #3e2723,   /* Thin definition line */
    0 10px 20px rgba(0,0,0,0.3) /* Deep Drop Shadow */
  `,
  backgroundColor: '#000', 
  cursor: 'pointer'
}

const videoStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
}


const glassOverlayStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%)',
  pointerEvents: 'none'
}

const labelStyle = {
  fontFamily: 'var(--font-pirate)',
  fontSize: '1.6rem',
  color: '#5c4033',
  margin: 0,
  textShadow: '0 1px 0 rgba(255,255,255,0.4)',
  letterSpacing: '1px'
}