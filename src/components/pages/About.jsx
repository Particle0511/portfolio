import { PageLayout } from './PageLayout'

export const About = () => {
  return (
    <PageLayout title="ABOUT ME">
      <div style={{ 
        display: 'flex', 
        height: '100%', 
        gap: '40px',
        
        
        alignItems: 'center', 
        
        
        justifyContent: 'center',
        padding: '0 20px' 
      }}>
        
        
        <div style={{ 
          flex: '0 0 300px', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          gap: '20px'
        }}>
         
          <img 
            src="/placeholders/sandesh.jpg" 
            alt="Sandesh Jadhav"
            style={{
              width: '260px',
              height: '260px',
              objectFit: 'cover', 
              borderRadius: '15px',
              border: '3px solid #000',
              boxShadow: '0 5px 15px rgba(0,0,0,0.5)',
              backgroundColor: '#3e2723' 
            }} 
          />

          
          <h2 style={{
            fontFamily: 'var(--font-pirate)',
            fontSize: '2rem',
            color: '#3e2723',
            textAlign: 'center',
            margin: 0
          }}>
            SANDESH JADHAV
          </h2>
        </div>

        
        <div 
          className="custom-scroll-text" 
          style={{ 
            flex: 1, 
            
            maxHeight: '100%', 
            overflowY: 'auto', 
            paddingRight: '15px',
            fontFamily: "'Judson', serif",
            fontSize: '1.4rem',
            lineHeight: '1.6',
            color: '#3e2723',
            textAlign: 'justify'
          }}
        >
          <p>
            I'm Sandesh Jadhav, a Computer Engineering undergraduate at Savitribai Phule Pune 
            University with 3 years of professional freelance experience. I don't build to learn, 
            I learn to build better.
          </p>

          <p>
            My work focuses on three intersecting domains: fintech trading systems, Formula 1 telemetry 
            and sports analytics, and real-time simulation platforms. Every project I build emphasizes 
            correctness, performance, and system-level thinking.
          </p>

          <p>
            I approach engineering as a craft: algorithms inform architecture, data structures drive 
            design, and every system is built to scale, perform, and last.
          </p>
        </div>

      </div>
    </PageLayout>
  )
}