// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.

(() => {
    const darkThemes = ['ayu', 'navy', 'coal'];
    const lightThemes = ['light', 'rust'];

    const classList = document.getElementsByTagName('html')[0].classList;

    let lastThemeWasLight = true;
    for (const cssClass of classList) {
        if (darkThemes.includes(cssClass)) {
            lastThemeWasLight = false;
            break;
        }
    }

    const preferences = window.bookPreferenceConfig;
    let readingFont = preferences.readingFonts[preferences.defaults.readingFont];
    try {
        const savedFont = window.localStorage.getItem(preferences.storageKeys.readingFont);
        if (Object.prototype.hasOwnProperty.call(preferences.readingFonts, savedFont)) {
            readingFont = preferences.readingFonts[savedFont];
        }
    } catch (error) {
        console.warn('Could not read the saved font preference for Mermaid diagrams.', error);
    }

    const theme = lastThemeWasLight ? 'default' : 'dark';
    mermaid.initialize({
        startOnLoad: false,
        theme,
        fontFamily: readingFont.family,
        themeVariables: { fontFamily: readingFont.family },
    });

    const renderMermaid = async () => {
        try {
            await window.loadBookGoogleFont(readingFont.googleFamily);
        } catch (error) {
            console.error('Unable to load the selected Google Font for Mermaid diagrams.', error);
        }

        try {
            await mermaid.run();
        } catch (error) {
            console.error('Mermaid diagrams could not be rendered.', error);
        }
    };
    renderMermaid();

    // Simplest way to make mermaid re-render the diagrams in the new theme is via refreshing the page

    for (const darkTheme of darkThemes) {
        document.getElementById('mdbook-theme-' + darkTheme).addEventListener('click', () => {
            if (lastThemeWasLight) {
                window.location.reload();
            }
        });
    }

    for (const lightTheme of lightThemes) {
        document.getElementById('mdbook-theme-' + lightTheme).addEventListener('click', () => {
            if (!lastThemeWasLight) {
                window.location.reload();
            }
        });
    }
})();
