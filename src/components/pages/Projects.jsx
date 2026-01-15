import { PageLayout } from './PageLayout'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'

export const Projects = () => {
  const setCurrentProject = useStore((state) => state.setCurrentProject)

  const projects = [
    { id: 'pitwall', label: 'PROJECT PITWALL', image: '/placeholders/proj-pitwall.jpg' },
    { id: 'ctx', label: 'CTX.PRO', image: '/placeholders/proj-ctx.jpg' },
    { id: 'ayushlink', label: 'AYUSHLINK', image: '/placeholders/proj-ayushlink.jpg' },
    { id: 'oracle', label: 'MAX VERSTAPPEN ORACLE', displayLabel: 'MAX VERSTAPPEN\nORACLE', image: '/placeholders/proj-oracle.jpg' }
  ]

  return (
    <PageLayout title="PROJECTS">
      <div 
        className="custom-scroll-text" 
        style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
          width: '100%', height: '100%', paddingTop: '20px', paddingBottom: '40px',
          overflowY: 'auto', overflowX: 'hidden'
      }}>
        <div style={gridStyle}>
          {projects.map((project) => {
            
           
            const objectFitType = (project.id === 'ayushlink' || project.id === 'ctx') ? 'fill' : 'cover'

            return (
              <motion.div 
                key={project.id}
                style={cardContainerStyle}
                onClick={() => setCurrentProject(project.id)} 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <div style={frameContainerStyle}>
                  <img 
                    src={project.image} 
                    alt={project.label}
                    style={{
                      ...imageStyle,
                      objectFit: objectFitType 
                    }}
                    onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.style.backgroundColor = '#5c4033'; }}
                  />
                  <div style={glassOverlayStyle} />
                </div>
                <h2 style={{...titleStyle, whiteSpace: 'pre-wrap'}}>
                   {project.displayLabel || project.label}
                </h2>
              </motion.div>
            )
          })}
        </div>
      </div>
    </PageLayout>
  )
}

const gridStyle = {
  display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px 50px', 
  width: '95%', maxWidth: '850px', justifyItems: 'center', padding: '10px'
}

const cardContainerStyle = {
  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', 
  cursor: 'pointer', width: '100%', maxWidth: '350px'
}

const frameContainerStyle = {
  width: '100%',
  aspectRatio: '16 / 9', 
  position: 'relative',
  padding: '3px', 
  backgroundColor: '#5c4033', 
  borderRadius: '12px', 
  boxShadow: `0 0 0 2px #8b6c42, 0 10px 20px rgba(0,0,0,0.4)`,
  overflow: 'hidden',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}

const imageStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '8px', 
  display: 'block'
}

const glassOverlayStyle = {
  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 60%)',
  pointerEvents: 'none', borderRadius: '12px'
}

const titleStyle = {
  fontFamily: 'var(--font-pirate)', fontSize: '1.6rem', color: '#5c4033', 
  margin: 0, textAlign: 'center', textShadow: '0 1px 0 rgba(255,255,255,0.4)',
  letterSpacing: '1px', lineHeight: '1.2'
}