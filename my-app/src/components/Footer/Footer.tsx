import styles from './footer.module.css';
import mailIcon from '../../assets/icons/contact/envelope-solid-charchoal.svg';
import phoneIcon from '../../assets/icons/contact/phone-solid-charcoal.svg';
import linkedinIcon from '../../assets/icons/contact/square-linkedin-charcoal.svg';
import { useScrollReveal } from '../../hooks/useScrollReveal';

function Footer() {
    const sectionRef = useScrollReveal<HTMLElement>();
    return(
        <footer ref={sectionRef} id="footer" className={`${styles.footer} grid-50`}>
            <div className={styles.footerColumn}>
                <h2>Let's work <span className={styles.violetText}>together</span></h2>
                <p>Have a project in mind or just want to say hello?
                I'd love to hear from you.</p>
            </div>
            <div className={`${styles.footerColumn} ${styles.footerLinks}`}>
                <a href="tel:+467392735"> <img className={styles.phone} src={phoneIcon} alt="" /> Call me +4673-927 35 23</a>
                <a href="mailto:angelica_92-@hotmail.com"> <img className={styles.mail} src={mailIcon} alt="" /> Mail me on Angelica_92-@hotmail.com</a>
                <a href="https://se.linkedin.com/in/angelica-shirazi"> <img className={styles.linkedin} src={linkedinIcon} alt="" /> Connect on LinkedIn</a>
                <a href="https://www.flaticon.com/free-animated-icons/screen" title="screen animated icons">Screen animated icons created by Magnific - Flaticon</a>
            </div>
        </footer>
    );
}
export default Footer;