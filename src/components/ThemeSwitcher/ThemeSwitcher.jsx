import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './ThemeSwitcher.css';

const ThemeSwitcher = () => {
    const { t } = useTranslation();

    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('portfolio-theme') === 'petrol'
            ? 'petrol'
            : 'violet';
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    return (
        <div
            className="theme-switcher"
            role="group"
            aria-label={t('theme.label')}
        >
            <button
                type="button"
                className="theme-option theme-violet"
                aria-label={t('theme.violet')}
                title={t('theme.violet')}
                aria-pressed={theme === 'violet'}
                onClick={() => setTheme('violet')}
            />

            <button
                type="button"
                className="theme-option theme-petrol"
                aria-label={t('theme.petrol')}
                title={t('theme.petrol')}
                aria-pressed={theme === 'petrol'}
                onClick={() => setTheme('petrol')}
            />
        </div>
    );
};

export default ThemeSwitcher;