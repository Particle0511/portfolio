import { PageLayout } from './PageLayout'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'

export const ProjectDetails = () => {
  const currentProjectId = useStore((state) => state.currentProject)
  const setCurrentProject = useStore((state) => state.setCurrentProject)

  const projectDataMap = {
    'oracle': {
      title: 'MAX VERSTAPPEN ORACLE',
      image: '/placeholders/proj-oracle.jpg',
      repoLink: 'https://github.com/Particle0511/max-verstappen-oracle',
      techStack: ['Next.js + React', 'Node.js', 'GraphQL', 'WebSockets', 'Docker', 'CI/CD Pipelines'],
      description: `Max Verstappen Oracle is a real-time Formula 1 telemetry and race-strategy intelligence platform designed to replicate the analytical environment used by professional motorsport engineers and pit wall strategists.\n\nThe system continuously streams simulated race telemetry, processes it through a distributed microservice architecture, and delivers live performance intelligence to an interactive web dashboard. It transforms raw motorsport data — such as lap times, sector performance, gaps, tyre behavior, and positional changes — into actionable strategic insight.\n\nUnlike static motorsport dashboards, the Oracle is built as a live, state-driven system. Telemetry flows through independent services, is synchronized via WebSockets at high frequency, and is unified through a GraphQL gateway that exposes a single, coherent race state to the frontend.\n\nThe result is a professional-grade Formula 1 race analysis environment that mirrors how modern teams evaluate driver performance, race evolution, and strategic windows — built from the ground up using real-time systems engineering principles.`
    },
    'ayushlink': {
      title: 'AYUSHLINK ICD',
      image: '/placeholders/proj-ayushlink.jpg',
      repoLink: 'https://github.com/Particle0511/Ayushlink-icd',
      techStack: ['Python', 'Flask', 'spaCy (NLP)', 'Semantic Search Engine', 'JWT Authentication'],
      description: `AyushLink ICD is a healthcare interoperability platform that bridges India’s traditional AYUSH medical systems with the global WHO ICD-11 diagnostic framework.\n\nThe system uses natural language processing to analyze patient symptoms and maps them to standardized ICD-11 medical codes, enabling cross-system diagnosis, record-keeping, and clinical interoperability. This allows alternative medicine practitioners and modern healthcare systems to communicate using a shared medical language without losing the context of traditional treatments.\n\nBy combining semantic similarity analysis with a dual-coding workflow, AyushLink ICD ensures that diagnoses remain both culturally relevant and globally compliant, making it suitable for national-scale healthcare digitization and data exchange.`
    },
    'ctx': {
      title: 'CTX.PRO',
      image: '/placeholders/proj-ctx.jpg',
      repoLink: 'https://github.com/Particle0511/CTX-PRO',
      techStack: ['HTML, CSS, JavaScript', 'Java (Backend)', 'Python (Market Engine)', 'Real-time Price Engine', 'Trading & Portfolio System'],
      description: `CTX.PRO is a real-time financial simulation platform that models a stock exchange for professional athletes, allowing users to trade player “shares” based on simulated performance and market behavior.\n\nThe system operates like a live trading terminal: prices update continuously, volatility reacts to market conditions, and buy/sell orders are executed instantly against a dynamic pricing engine. Every athlete functions as a financial asset whose value fluctuates based on performance signals, momentum, and trading activity.\n\nBy combining sports analytics with financial market mechanics, CTX.PRO creates a high-frequency, state-driven trading environment that mirrors how real-world exchanges respond to news, sentiment, and liquidity — but applied to the world of competitive sports.`
    },
    'pitwall': {
      title: 'PROJECT PITWALL',
      image: '/placeholders/proj-pitwall.jpg',
      repoLink: 'https://github.com/Particle0511/project-pitwall',
      techStack: ['Python', 'Flask', 'FastF1 API', 'JavaScript (Canvas Rendering)', 'Pandas & NumPy'],
      description: `Project Pitwall is a high-fidelity Formula 1 telemetry and race-analysis platform designed to replicate the data environment of a professional F1 pit wall.\n\nThe system ingests historical Grand Prix telemetry and synchronizes multiple data streams — lap times, sector performance, tyre usage, race gaps, and event logs — into a single interactive dashboard. It allows users to replay races as dynamic simulations rather than static charts, providing real-time visual insight into how a race evolves.\n\nBy transforming raw motorsport data into synchronized visual intelligence, Project Pitwall delivers a race-engineering perspective on driver performance, strategy shifts, and competitive dynamics across an entire Grand Prix.`
    }
  }

  const data = projectDataMap[currentProjectId]
  if (!data) return null;

  
  const objectFitType = (currentProjectId === 'ayushlink' || currentProjectId === 'ctx') ? 'fill' : 'cover'

  return (
    <PageLayout title={data.title} onCustomClose={() => setCurrentProject(null)}>
      <div 
        className="custom-scroll-text"
        style={scrollContainerStyle}
      >
        
        
        <div style={frameContainerStyle}>
           <img 
             src={data.image} 
             alt={data.title}
             style={{
               ...imageStyle,
               objectFit: objectFitType 
             }}
             onError={(e) => {
               e.target.style.display = 'none';
               e.target.parentNode.style.backgroundColor = '#5c4033'; 
             }}
           />
           <div style={glassOverlayStyle} />
        </div>

        
        <div style={threeBoxesContainerStyle}>
           
           <div style={{ ...boxStyle, flex: '2 1 400px', height: '400px' }}> 
             <h2 style={boxHeaderStyle}>DESCRIPTION</h2>
             <div className="custom-scroll-text" style={scrollableTextStyle}>
                <p style={boxTextStyle}>{data.description}</p>
             </div>
           </div>

          
           <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '25px', height: '400px' }}>
             
             <div style={{...boxStyle, flex: 1}}> 
               <h2 style={boxHeaderStyle}>TECH STACK</h2>
               <ul style={listStyle}>
                 {data.techStack.map((tech, index) => (
                   <li key={index} style={listItemStyle}>{tech}</li>
                 ))}
               </ul>
             </div>

             <motion.a 
               href={data.repoLink}
               target="_blank"
               rel="noopener noreferrer"
               style={{...boxStyle, textDecoration: 'none', cursor: 'pointer', flex: '0 0 auto'}}
               whileHover={{ scale: 1.02, boxShadow: '0 5px 15px rgba(0,0,0,0.3)' }}
               whileTap={{ scale: 0.98 }}
             >
               <h2 style={{...boxHeaderStyle, marginBottom: '10px'}}>GITHUB REPO</h2>
               <img src="/socials/icon-github.png" alt="GitHub" style={{width: '45px', marginBottom: '8px'}}/>
               <span style={boxLinkTextStyle}>View Source Code</span>
             </motion.a>
           </div>
        </div>

      </div>
    </PageLayout>
  )
}

const scrollContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start',
  width: '100%',
  height: '100%',
  paddingTop: '10px',
  paddingBottom: '40px',
  overflowY: 'auto',
  overflowX: 'hidden',
  gap: '30px'
}

const frameContainerStyle = {
  width: '95%',
  maxWidth: '750px',
  aspectRatio: '16 / 9',
  position: 'relative',
  padding: '3px',
  backgroundColor: '#5c4033',
  borderRadius: '12px',
  boxShadow: `0 0 0 2px #8b6c42, 0 10px 20px rgba(0,0,0,0.4)`,
  overflow: 'hidden',
  flexShrink: 0,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}

const imageStyle = {
  width: '100%',
  height: '100%',
  
  borderRadius: '4px',
  display: 'block'
}

const glassOverlayStyle = {
  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
  background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 60%)',
  pointerEvents: 'none', borderRadius: '12px'
}

const threeBoxesContainerStyle = {
  display: 'flex',
  flexWrap: 'wrap', 
  justifyContent: 'center',
  alignItems: 'stretch', 
  gap: '25px',
  width: '95%',
  maxWidth: '900px',
  paddingBottom: '20px'
}

const boxStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  background: 'rgba(255, 255, 255, 0.15)', 
  border: '3px solid #5c4033',
  borderRadius: '12px',
  textAlign: 'center',
  boxShadow: 'inset 0 0 10px rgba(92, 64, 51, 0.1)'
}

const scrollableTextStyle = {
  width: '100%',
  height: '100%',
  overflowY: 'auto', 
  paddingRight: '10px', 
  textAlign: 'justify'
}

const boxHeaderStyle = {
  fontFamily: 'var(--font-pirate)',
  fontSize: '1.5rem',
  color: '#5c4033',
  margin: '0 0 12px 0',
  textShadow: '0 1px 0 rgba(255,255,255,0.4)',
  flexShrink: 0 
}

const boxTextStyle = {
  fontFamily: "'Judson', serif",
  fontSize: '1.2rem',
  color: '#3e2723',
  lineHeight: '1.5',
  whiteSpace: 'pre-line',
}

const boxLinkTextStyle = {
  fontFamily: "'Judson', serif",
  fontSize: '1.1rem',
  color: '#3e2723',
  fontWeight: 'bold',
  textDecoration: 'underline'
}

const listStyle = {
  listStyleType: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px'
}

const listItemStyle = {
  fontFamily: "'Judson', serif",
  fontSize: '1.2rem',
  color: '#3e2723',
  fontWeight: '600'
}