import { PageLayout } from './PageLayout'

export const Achievements = () => {
  return (
    <PageLayout title="ACHIEVEMENTS">
      <div 
        className="custom-scroll-text" 
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start', 
          gap: '30px', 
          height: '100%',
          width: '100%',
          textAlign: 'center',
          paddingTop: '10px',
          overflowY: 'auto',
          paddingRight: '10px' 
      }}>

        
        <div style={sectionStyle}>
          <h2 style={subHeaderStyle}>UNSTOP</h2>
          <p style={textStyle}>Global Rank: 334 out of 2,453,131 participants</p>
          <p style={textStyle}>Percentile: Top 0.01%</p>
        </div>

       
        <div style={sectionStyle}>
          <h2 style={subHeaderStyle}>LEETCODE</h2>
          <p style={textStyle}>Global Rank: (Rank &lt;1600) in worldwide</p>
          <p style={textStyle}>Percentile: Top 0.5%</p>
        </div>

        
        <div style={sectionStyle}>
          <h2 style={subHeaderStyle}>ENGAGEMENT METRICS</h2>
          <p style={textStyle}>Hackathons Completed: 50+</p>
          <p style={textStyle}>Competitions Participated: ~ 90</p>
          <p style={textStyle}>Professional Certifications: 266</p>
        </div>

      </div>
    </PageLayout>
  )
}


const sectionStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
  alignItems: 'center'
}

const subHeaderStyle = {
  fontFamily: 'var(--font-pirate)',
  fontSize: '2.5rem', 
  color: '#5c4033', 
  margin: '0',
  textShadow: '0px 1px 0px rgba(255,255,255,0.4)'
}

const textStyle = {
  fontFamily: "'Judson', serif",
  fontSize: '1.4rem', 
  color: '#3e2723', 
  margin: '3px 0',
  fontWeight: '600'
}