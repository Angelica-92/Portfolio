import Navigation from '../Navigation/Navigation';
import  styles from './header.module.css';
import logo from '../../assets/images/Logo - light bg.svg'
function Header () {
    return (
        <header className={styles.siteHeader}>
            <div className={styles.siteHeaderLogo}>
                <a href="/"><img src={logo} alt="Logo" /></a>
            </div>
            <Navigation />
        </header>
    )
}

export default Header;