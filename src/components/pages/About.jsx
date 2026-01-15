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
        
        {/* 📸 LEFT COLUMN: Image & Name */}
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

        {/* 📝 RIGHT COLUMN: Bio Text */}
        <div 
          className="custom-scroll-text" 
          style={{ 
            flex: 1, 
            maxHeight: '100%', 
            overflowY: 'auto', 
            paddingRight: '15px',
            fontFamily: "'Judson', serif",
            fontSize: '1.35rem', // Slightly adjusted for better fit with more text
            lineHeight: '1.5',
            color: '#3e2723',
            textAlign: 'justify'
          }}
        >
          <p>
            I am Sandesh Jadhav, a second year Computer Engineering student at SPPU focused on building 
            high performance and data driven software systems. My engineering foundation is built on strong 
            algorithmic thinking, with a global LeetCode rank in the top 0.5 percent and more than 3000 
            problems solved across competitive platforms. This allows me to approach complex systems with 
            precision, efficiency, and reliability.
          </p>

          <p>
            My core interests lie in Fintech and Sports Technology. In Fintech, I work on financial data 
            pipelines, trading logic, and analytical systems that require low latency, accuracy, and robustness. 
            In Sports Technology, I explore how physics based simulations, C++ engines, and machine learning 
            models can be used to analyze and predict player and game performance.
          </p>

          <p>
            Alongside this, I focus on DevOps and cloud engineering, where I design secure, scalable, and 
            automated environments for deploying and running applications. My work with Linux systems and 
            cloud infrastructure helps ensure that what I build is not just correct in theory but reliable 
            in real world conditions.
          </p>

          <p>
            I bring a strong builder mindset shaped by more than 50 hackathons and technical projects, 
            where ideas are turned into working systems under tight constraints. My background in music 
            production and hardware modeling adds a creative and structural perspective to how I design 
            and optimize technology.
          </p>
        </div>

      </div>
    </PageLayout>
  )
}