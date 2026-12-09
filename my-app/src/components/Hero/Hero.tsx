import  styles from './hero.module.css';
import gif from '../../assets/images/computer-screen-transparent.gif';
import heart from '../../assets/icons/heart-solid-charcoal.svg';


function Hero () {
    return (
        <section className={`${styles.hero} container grid-50`}>
            <div className={styles.heroText}>
                <span className={styles.heroProfession}>FRONTEND DEVELOPER <img className={styles.heart} src={heart} alt="" /> UX/UI DESIGNER</span>
                <h1>Where Design Meets Development, <span className={styles.heroSpan}>Magic Happens.</span></h1>
                <p>I create thoughtful digital experiences where clean code, creativity and accessibility come together.</p>
                <a className={`blackButton ${styles.heroButton}`} href="#projects">Explore my work </a>
            </div>
            <div className={styles.heroImage}>
                <img alt="interactive computer screen" src={gif} />
            </div>
        </section>
    )
}
export default Hero;