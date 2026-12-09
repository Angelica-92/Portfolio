import {useState} from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './skills.module.css';
import {skills} from  '../../data/skills.ts';

function Skills () {
    const [activeCategory, setActiveCategory] = useState<'frontend' | 'ux'>('frontend');
    const filteredSkills = skills.filter((skill) => skill.category === activeCategory );
    const sectionRef = useScrollReveal<HTMLElement>();
    return(
        <section id="skills" ref={sectionRef} className={`${styles.skills} reveal`}>
            <h2>Skills</h2>
            <div className='filterContainer'>
               <button
                    type="button"
                    className={` ${
                        activeCategory === 'frontend' ? 'active' : ''
                    } filterButton`}
                    onClick={() => setActiveCategory('frontend')}
                >
                 Frontend
               </button>
               <button 
                    type="button"
                    className={`${
                        activeCategory === 'ux' ? 'active' : ''
                    } filterButton`}
                    onClick={() => setActiveCategory('ux')}
                >
                    UX/UI Design    
                </button>             
            </div>
            <div className={`grid-5 ${styles.skillsCards}`} >
                {filteredSkills.map((skill => 
                <div className={`${styles.skillCard} ${styles[skill.category]}`} key={skill.id}>
                    <img src={skill.icon} alt={skill.name}/>
                    <p>{skill.name}</p>
                </div>

                ))}
            </div>
        </section>
    )
}

export default Skills;