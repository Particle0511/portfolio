import { PageLayout } from './PageLayout'

// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Howl } from 'howler'

const clickSound = new Howl({ src: ['/audio/click.mp3'], volume: 0.5 })

export const Contact = () => {
  
  const handleSubmit = (e) => {
    e.preventDefault()
    clickSound.play()
    alert("Message Sent! (Demo Mode)")
  }

  return (
    <PageLayout title="GET IN TOUCH">
      <div className="custom-scroll-text" style={containerStyle}>
        
        
        <p style={subtitleStyle}>I'd like to hear from you!</p>

        
        <form style={formStyle} onSubmit={handleSubmit}>
          
          
          <div style={rowStyle}>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>FIRST NAME:</label>
              <input type="text" style={inputStyle} required />
            </div>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>LAST NAME:</label>
              <input type="text" style={inputStyle} required />
            </div>
          </div>

          
          <div style={inputGroupStyle}>
            <label style={labelStyle}>EMAIL:</label>
            <input type="email" style={inputStyle} required />
          </div>

         
          <div style={inputGroupStyle}>
            <label style={labelStyle}>MESSAGE:</label>
            <textarea style={{...inputStyle, height: '100px', resize: 'none'}} required />
          </div>

          
          <motion.button 
            type="submit"
            style={submitButtonStyle}
            whileHover={{ scale: 1.05, backgroundColor: '#3e2723', color: '#d4af37' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => clickSound.play()}
          >
            SEND
          </motion.button>
        </form>

      </div>
    </PageLayout>
  )
}


const containerStyle = {
  display: 'flex', 
  flexDirection: 'column', 
  alignItems: 'center',
  width: '100%', 
  
 
  paddingBottom: '200px', 
  boxSizing: 'border-box'
}

const subtitleStyle = {
  fontFamily: "'Judson', serif", fontSize: '1.2rem', color: '#3e2723',
  marginTop: '-25px', marginBottom: '20px', fontStyle: 'italic'
}

const formStyle = {
  display: 'flex', flexDirection: 'column', gap: '15px',
  width: '100%', maxWidth: '550px'
}

const rowStyle = {
  display: 'flex', gap: '20px', width: '100%'
}

const inputGroupStyle = {
  display: 'flex', flexDirection: 'column', gap: '5px', flex: 1
}

const labelStyle = {
  fontFamily: 'var(--font-pirate)', fontSize: '1.1rem', color: '#5c4033',
  marginLeft: '10px', letterSpacing: '1px'
}

const inputStyle = {
  width: '100%', padding: '12px 15px',
  borderRadius: '25px', 
  border: '3px solid #5c4033',
  background: 'rgba(255, 255, 255, 0.3)', 
  fontFamily: "'Judson', serif", fontSize: '1.1rem', color: '#3e2723',
  outline: 'none', fontWeight: 'bold', boxSizing: 'border-box'
}

const submitButtonStyle = {
  width: '180px',           
  alignSelf: 'center', 
  padding: '12px 0',        
  
  
  marginTop: '15px',        
  
  borderRadius: '30px', 
  border: 'none',
  backgroundColor: '#5c4033', 
  color: '#d4af37', 
  fontFamily: 'var(--font-pirate)', 
  fontSize: '1.5rem', 
  cursor: 'pointer',
  boxShadow: '0 4px 10px rgba(0,0,0,0.3)', 
  letterSpacing: '2px',
  
  
  flexShrink: 0 
}