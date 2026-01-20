import { useState, useEffect } from 'react';

export const useDarkMode = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const element = document.documentElement;

    // Create a temporary style element to disable all transitions/animations
    const disableTransitions = document.createElement('style');
    disableTransitions.innerHTML = `
      * {
        -webkit-transition: none !important;
        -moz-transition: none !important;
        -ms-transition: none !important;
        -o-transition: none !important;
        transition: none !important;
        animation: none !important;
      }
    `;

    // Add same-frame transition suppression
    document.head.appendChild(disableTransitions);

    if (darkMode) {
      element.classList.add('dark');
    } else {
      element.classList.remove('dark');
    }

    // Force a reflow to ensure the theme change is processed without transitions
    void element.offsetHeight;

    // Use a small timeout to ensure the browser has processed the change
    // before we re-enable transitions for standard interactions (like hovers)
    const timeout = setTimeout(() => {
      document.head.removeChild(disableTransitions);
    }, 0);

    return () => clearTimeout(timeout);
  }, [darkMode]);

  return { darkMode, setDarkMode };
};
