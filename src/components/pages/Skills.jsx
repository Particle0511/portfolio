import { PageLayout } from './PageLayout'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

export const Skills = () => {
  return (
    <PageLayout title="SKILLS">
      <div 
        className="custom-scroll-text" 
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start', 
          width: '100%',
          height: '100%',
          gap: '40px', 
          paddingTop: '10px',
          paddingBottom: '40px', 
          overflowY: 'auto',
          overflowX: 'hidden'
      }}>
        
      
        <div style={rowStyle}>
           
           
           <div style={groupStyle}>
              <h2 style={labelStyle}>PRIMARY <br/> LANGUAGES :</h2>
              <motion.div 
                whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(92, 64, 51, 0.4)' }}
                style={fancyBoxStyle}
              >
                 <img src="/skills/skill-cpp.png" style={iconStyle} alt="C++" />
                 <img src="/skills/skill-java.png" style={iconStyle} alt="Java" />
              </motion.div>
           </div>

           
           <div style={groupStyle}>
              <h2 style={labelStyle}>DEVOPS & <br/> INFRASTRUCTURE:</h2>
              <motion.div 
                whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(92, 64, 51, 0.4)' }}
                style={fancyBoxStyle}
              >
                 <img src="/skills/skill-docker.png" style={iconStyle} alt="Docker" />
                 <img src="/skills/skill-infra.png" style={iconStyle} alt="Infra" />
              </motion.div>
           </div>

        </div>

        
        <div style={rowStyle}>
           
           
           <div style={groupStyle}>
              <h2 style={labelStyle}>FRONTEND :</h2>
              <motion.div 
                whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(92, 64, 51, 0.4)' }}
                style={{ ...fancyBoxStyle, width: '160px' }} 
              >
                 <img src="/skills/skill-js.png" style={iconStyle} alt="JS" />
              </motion.div>
           </div>

           
           <div style={groupStyle}>
              <h2 style={labelStyle}>BACKEND & DATA :</h2>
              <motion.div 
                whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(92, 64, 51, 0.4)' }}
                style={{ ...fancyBoxStyle, width: '340px' }} 
              >
                 <img src="/skills/skill-python.png" style={iconStyle} alt="Python" />
                 <img src="/skills/skill-mysql.png" style={iconStyle} alt="MySQL" />
              </motion.div>
           </div>

        </div>

      </div>
    </PageLayout>
  )
}


const rowStyle = {
  display: 'flex',
  gap: '50px', 
  justifyContent: 'center',
  width: '100%',
  alignItems: 'flex-start',
  flexWrap: 'wrap' 
}

const groupStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center'
}

const labelStyle = {
  fontFamily: 'var(--font-pirate)',
  fontSize: '1.5rem',
  color: '#3e2723', 
  marginBottom: '12px',
  lineHeight: '1.1',
  textShadow: '0 1px 0 rgba(255,255,255,0.4)'
}


const fancyBoxStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '25px',
  minWidth: '220px',
  height: '110px',
  
  
  border: '3px solid #5c4033', 
  borderRadius: '16px',
  backgroundColor: 'rgba(255, 255, 255, 0.15)', 
  

  boxShadow: `
    0 0 0 4px #8b6c42,  /* 🟤 BROWN Outer Ring */
    0 0 0 6px #5c4033,  /* Dark Wood Outline */
    inset 0 0 20px rgba(92, 64, 51, 0.2), 
    0 5px 10px rgba(0,0,0,0.2)
  `,
  
  cursor: 'pointer',
  transition: 'all 0.3s ease'
}

const iconStyle = {
  width: '55px', 
  height: '55px',
  objectFit: 'contain',
  filter: 'drop-shadow(0 4px 2px rgba(0,0,0,0.2))'
}