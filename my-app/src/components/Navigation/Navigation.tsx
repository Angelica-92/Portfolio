import { useState } from 'react';
import styles from './navigation.module.css';
import menuIcon from '../../assets/icons/menu.svg';
import closeIcon from '../../assets/icons/close.svg';

function Navigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function toggleMenu() {
        setIsMenuOpen((prev) => !prev)
    }

    return (
        <nav className={styles.navigation} aria-lable="Huvudnavigation">
            <button 
                type="button"
                className={styles.menuButton}
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
                onClick={toggleMenu}
            >
                <img
                    src={isMenuOpen ? closeIcon : menuIcon}
                    alt=""
                    width="28"
                    height="28"
                />
            </button>

            <ul 
                id="main-navigation"
                className={`${styles.mainNavigation} ${
                    isMenuOpen ? styles.isOpen : ''
                }`}
            >
                <li className={styles.mainNavigationItem}><a href="/">Home</a></li>
                <li className={styles.mainNavigationItem}><a href="#about">About me</a></li>
                <li className={styles.mainNavigationItem}><a href="#skills">Skills</a></li>
                <li className={styles.mainNavigationItem}><a href="#projects">Selected work</a></li>
                <li className={styles.mainNavigationItem}><a href="#footer">Contact</a></li>
            </ul>
        </nav>
    )
}


export default Navigation;