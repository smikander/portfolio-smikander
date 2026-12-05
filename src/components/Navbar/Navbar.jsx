import React, { useEffect, useState } from 'react';
import './Navbar.css';
import '../../i18n';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../Languageswitcher/Languageswitcher';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';

const Navbar = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (!event.target.closest('.navbar')) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener(
                'mousedown',
                handleOutsideClick
            );
        };
    }, []);

    return (
        <nav className="navbar">
            <span className="navbar-name">Sari Mikander</span>

            <button
                type="button"
                className="navbar-toggle"
                aria-expanded={isOpen}
                aria-controls="navbar-links"
                aria-label={t('navbar.toggleMenu')}
                onClick={() => setIsOpen(!isOpen)}
            >
                ☰
            </button>

            <div
                id="navbar-links"
                className={`navbar-links ${isOpen ? 'open' : ''}`}
            >
                <a href="#hero">{t('navbar.hero')}</a>
                <a href="#skills">{t('navbar.skills')}</a>
                <a href="#projects">{t('navbar.projects')}</a>
                <a href="#education">{t('navbar.education')}</a>
                <a href="#contact">{t('navbar.contact')}</a>

                <div className="navbar-controls">
                    <LanguageSwitcher />
                    <ThemeSwitcher />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;