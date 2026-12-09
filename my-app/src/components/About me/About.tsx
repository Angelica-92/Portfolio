import { useScrollReveal } from '../../hooks/useScrollReveal';
import profile from '../../assets/images/profile.jpeg';
import styles from './about.module.css';
function About() {
    const sectionRef = useScrollReveal<HTMLElement>();
    return(
        <section id="about" ref={sectionRef} className={`${styles.about} reveal container grid-50`}>

            <div className={styles.aboutImageWrapper}>
                <img src={profile} alt="profile photo"/>
            </div>

            <div className={styles.aboutTextWrapper}>
                <h2>About me</h2>
                <p>Hi! I'm <span className={styles.violetText}>Angelica Mardini</span> , a creative and curious Frontend Developer & UX/UI Designer with over 5 years of experience in web development.</p>
                <p>I'm passionate about bringing design and development together to create intuitive, accessible and engaging digital experiences. With a positive mindset and a love for problem-solving, I enjoy turning ideas into thoughtful, user-centered solutions.</p>
                <a href="../../assets/public/2026_Angelica_Mardini_CV.pdf" download="2026_Angelica_Mardini_CV.pdf" className={`blackButton ${styles.aboutButton}`}>Download CV</a>
            </div>
        </section>
    )
}

export default About;