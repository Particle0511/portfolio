import { PageLayout } from './PageLayout'

// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { SOCIAL_LINKS } from '../../utils/constants'

export const Socials = () => {
  
  
  const socials = [
    { 
      id: 'gmail', 
      label: 'GMAIL', 
      icon: '/socials/icon-gmail.png', 
      url: SOCIAL_LINKS.gmail, 
      layout: 'left' 
    },
    { 
      id: 'instagram', 
      label: 'INSTAGRAM', 
      icon: '/socials/icon-instagram.png', 
      url: SOCIAL_LINKS.instagram, 
      layout: 'right' 
    },
    { 
      id: 'linkedin', 
      label: 'LINKEDIN', 
      icon: '/socials/icon-linkedin.png', 
      url: SOCIAL_LINKS.linkedin, 
      layout: 'left' 
    },
    { 
      id: 'unstop', 
      label: 'UNSTOP', 
      icon: '/socials/icon-unstop.png', 
      url: SOCIAL_LINKS.unstop, 
      layout: 'right' 
    },
    { 
      id: 'github', 
      label: 'GITHUB', 
      icon: '/socials/icon-github.png', 
      url: SOCIAL_LINKS.github, 
      layout: 'center' 
    }
  ]

  return (
    <PageLayout title="SOCIALS">
      <div 
        className="custom-scroll-text" 
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          
          
          justifyContent: 'center', 
          
          width: '100%',
          height: '100%',
          overflowY: 'auto',
          overflowX: 'hidden'
      }}>

        <div style={gridContainer}>
          {socials.map((social) => {
            
            const isCentered = social.layout === 'center'

            return (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...buttonStyle,
                  
                  
                  gridColumn: isCentered ? '1 / -1' : 'auto',
                  justifySelf: isCentered ? 'center' : (social.layout === 'right' ? 'end' : 'start'),

                 
                  flexDirection: social.layout === 'right' ? 'row-reverse' : 'row'
                }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: '0 0 0 4px #d4af37, 0 0 15px rgba(212, 175, 55, 0.6)' 
                }}
                whileTap={{ scale: 0.95 }}
              >
                
               
                <img src={social.icon} alt={social.label} style={iconStyle} />

              
                <span style={textStyle}>{social.label}</span>

              </motion.a>
            )
          })}
        </div>

      </div>
    </PageLayout>
  )
}



const gridContainer = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr', 
  columnGap: '20px', 
  rowGap: '25px', 
  width: '90%',
  maxWidth: '700px', 
  padding: '10px'
}

const buttonStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between', 
  padding: '12px 25px',
  width: '100%',
  maxWidth: '280px', 
  height: '70px',
  textDecoration: 'none',
  
  
  background: 'rgba(255, 255, 255, 0.15)', 
  border: '3px solid #5c4033', 
  borderRadius: '12px',
  boxShadow: `
    0 0 0 2px #8b6c42, 
    inset 0 0 10px rgba(92, 64, 51, 0.2), 
    0 4px 6px rgba(0,0,0,0.2)
  `,
  cursor: 'pointer',
  transition: 'border-color 0.3s'
}

const iconStyle = {
  width: '40px',
  height: '40px',
  objectFit: 'contain',
  filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.3))'
}

const textStyle = {
  fontFamily: 'var(--font-pirate)',
  fontSize: '1.5rem',
  color: '#3e2723', 
  textShadow: '0 1px 0 rgba(255,255,255,0.4)',
  letterSpacing: '1px',
  flex: 1, 
  textAlign: 'center' 
}