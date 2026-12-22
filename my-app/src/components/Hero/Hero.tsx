import  styles from './hero.module.css';
//import gif from '../../assets/images/computer-screen-transparent.gif';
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
            <div className={styles.heroConsole}>
                <div className={styles.console}>
                    <div className={styles.circleContainer}>
                        <span className={`${styles.circle} ${styles.circleLavender}`}></span>
                        <span className={`${styles.circle} ${styles.circleIvory}`}></span>
                        <span className={`${styles.circle} ${styles.circleIvory}`}></span>
                        <span className={styles.fileText}>Portfolio.js</span>
                    </div>
                    <div className={styles.code}>
                        <span className={styles.codeLavender}>const </span><span className={styles.codeIvory}>create</span><span className={styles.codeViolet}>Magic</span><span className={styles.codeIvory}> = () {'=>'} {'{'}</span>
                        <div>
                            <p><span className={styles.codeLavender}> const </span><span className={styles.codeIvory}>design</span> <span className={styles.codeIvory}> {'='} </span> <span className={styles.codeSage}>{"'Creativity';"}</span></p>
                            <p><span className={styles.codeLavender}> const </span><span className={styles.codeIvory}>code</span> <span className={styles.codeIvory}> {'='} </span> <span className={styles.codeSage}>{"'Logic';"}</span></p>
                            <p><span className={styles.codeLavender}> return </span><span className={styles.codeIvory}> {'`${design}'}</span> <span className={styles.codeIvory}> {'+'} </span> <span className={styles.codeIvory}>{'${code};`'}</span></p>
                        </div>
                        <p><span className={styles.codeIvory}>{'}'}</span></p>
                        <p><span className={styles.codeLavender}>{'console'}</span><span className={styles.codeIvory}>{'.log('}</span><span className={styles.codeIvory}>create</span><span className={styles.codeViolet}>Magic</span><span className={styles.codeIvory}>{'());'}</span></p>

                        </div>
                    </div>
                </div>
        </section>
    )
}
export default Hero;