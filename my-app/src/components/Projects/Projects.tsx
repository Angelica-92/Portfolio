import {useState} from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './projects.module.css';
import {projects} from  '../../data/projects';

function Projects() {
    const [activeCategory, setActiveCategory] = useState<'professional' | 'concept'>('professional');
    const filteredProjects = projects.filter((project) => project.category === activeCategory);
    const sectionRef = useScrollReveal<HTMLElement>();
    return (
        <section id="projects" ref={sectionRef}  className={`${styles.projects} reveal`}>
            <h2>Selected work</h2>
            <div className="filterContainer">
                <button 
                    type="button" 
                    className={`${activeCategory === 'professional' ? 'active' : ''} filterButton`}
                    onClick={() => setActiveCategory('professional')}
                    >
                    Professional Work 
                </button>
                <button 
                    type="button" 
                    className={`${activeCategory === 'concept' ? 'active' : ''} filterButton`}
                    onClick={() => setActiveCategory('concept')}
                    >
                    Concept projects
                </button>
            </div>
            <div className={`${styles.project} grid-50`}>
                {filteredProjects.map((project => 
                    
                    <div className={styles.projectCard} key={project.id}> 
                        <img src={project.image} alt={project.name}/>
                        <h3>{project.name}</h3>
                        <p>{project.desc}</p>
                        <div className={styles.projectSkills}>
                            {project.skills.map((skill) => (
                            <span className={styles.skill} key={skill}>{skill}</span>
                            ))}
                        </div>
                        
                        
                    </div>

                ))}
            </div>
        </section>
    )


}

export default Projects;