import { useStore } from '../../store/useStore'
import { AnimatePresence } from 'framer-motion'

import { About } from '../pages/About'
import { Projects } from '../pages/Projects'
import { ProjectDetails } from '../pages/ProjectDetails' 
import { Skills } from '../pages/Skills'
import { Achievements } from '../pages/Achievements'
import { Interests } from '../pages/Interests'
import { Socials } from '../pages/Socials'
import { Contact } from '../pages/Contact'

export const OverlayManager = () => {
  const currentPage = useStore((state) => state.currentPage)
  const currentProject = useStore((state) => state.currentProject) 

  return (
    
    <AnimatePresence mode="wait">
      
      
      {currentProject && (
        <ProjectDetails key="project-details" />
      )}

     
      {!currentProject && currentPage === 'about' && <About key="about" />}
      {!currentProject && currentPage === 'projects' && <Projects key="projects" />}
      {!currentProject && currentPage === 'skills' && <Skills key="skills" />}
      {!currentProject && currentPage === 'achievements' && <Achievements key="achievements" />}
      {!currentProject && currentPage === 'interests' && <Interests key="interests" />}
      {!currentProject && currentPage === 'socials' && <Socials key="socials" />}
      {!currentProject && currentPage === 'contact' && <Contact key="contact" />}

    </AnimatePresence>
  )
}