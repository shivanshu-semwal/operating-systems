(() => {
    const font = (name, fallback) => Object.freeze({
        label: name,
        family: `"${name}", ${fallback}`,
        googleFamily: name,
    });

    window.bookPreferenceConfig = Object.freeze({
        readingFonts: Object.freeze({
            roboto: font('Roboto', 'sans-serif'),
            lato: font('Lato', 'sans-serif'),
            montserrat: font('Montserrat', 'sans-serif'),
            poppins: font('Poppins', 'sans-serif'),
            nunito: font('Nunito', 'sans-serif'),
            'source-sans-3': font('Source Sans 3', 'sans-serif'),
            'source-sans-pro': font('Source Sans Pro', 'sans-serif'),
            'noto-sans': font('Noto Sans', 'sans-serif'),
            ubuntu: font('Ubuntu', 'sans-serif'),
            'fira-sans': font('Fira Sans', 'sans-serif'),
            'work-sans': font('Work Sans', 'sans-serif'),
            'atkinson-hyperlegible': font('Atkinson Hyperlegible', 'sans-serif'),
            merriweather: font('Merriweather', 'serif'),
            lora: font('Lora', 'serif'),
            literata: font('Literata', 'serif'),
            'pt-sans': font('PT Sans', 'sans-serif'),
            'libre-baskerville': font('Libre Baskerville', 'serif'),
            'ibm-plex-sans': font('IBM Plex Sans', 'sans-serif'),
            'eb-garamond': font('EB Garamond', 'serif'),
            inter: font('Inter', 'sans-serif'),
            'roboto-slab': font('Roboto Slab', 'serif'),
            raleway: font('Raleway', 'sans-serif'),
            oswald: font('Oswald', 'sans-serif'),
            rubik: font('Rubik', 'sans-serif'),
            cabin: font('Cabin', 'sans-serif'),
            karla: font('Karla', 'sans-serif'),
            manrope: font('Manrope', 'sans-serif'),
            'dm-sans': font('DM Sans', 'sans-serif'),
            'dm-serif-display': font('DM Serif Display', 'serif'),
            'crimson-text': font('Crimson Text', 'serif'),
            arvo: font('Arvo', 'serif'),
            quicksand: font('Quicksand', 'sans-serif'),
            oxygen: font('Oxygen', 'sans-serif'),
            'josefin-sans': font('Josefin Sans', 'sans-serif'),
            bitter: font('Bitter', 'serif'),
            barlow: font('Barlow', 'sans-serif'),
            'exo-2': font('Exo 2', 'sans-serif'),
            mulish: font('Mulish', 'sans-serif'),
            'playfair-display': font('Playfair Display', 'serif'),
            'space-grotesk': font('Space Grotesk', 'sans-serif'),
            'source-serif-4': font('Source Serif 4', 'serif'),
            'merriweather-sans': font('Merriweather Sans', 'sans-serif'),
            'league-spartan': font('League Spartan', 'sans-serif'),
            'red-hat-display': font('Red Hat Display', 'sans-serif'),
            spectral: font('Spectral', 'serif'),
            'zilla-slab': font('Zilla Slab', 'serif'),
        }),
        monospaceFonts: Object.freeze({
            'fira-code': font('Fira Code', 'monospace'),
            'jetbrains-mono': font('JetBrains Mono', 'monospace'),
            'ibm-plex-mono': font('IBM Plex Mono', 'monospace'),
            'ubuntu-mono': font('Ubuntu Mono', 'monospace'),
            inconsolata: font('Inconsolata', 'monospace'),
            'roboto-mono': font('Roboto Mono', 'monospace'),
            'anonymous-pro': font('Anonymous Pro', 'monospace'),
            'space-mono': font('Space Mono', 'monospace'),
            'azeret-mono': font('Azeret Mono', 'monospace'),
            'dm-mono': font('DM Mono', 'monospace'),
            'red-hat-mono': font('Red Hat Mono', 'monospace'),
            'oxygen-mono': font('Oxygen Mono', 'monospace'),
            cousine: font('Cousine', 'monospace'),
            'cutive-mono': font('Cutive Mono', 'monospace'),
            'courier-prime': font('Courier Prime', 'monospace'),
            'martian-mono': font('Martian Mono', 'monospace'),
            'b612-mono': font('B612 Mono', 'monospace'),
            'share-tech-mono': font('Share Tech Mono', 'monospace'),
            'nanum-gothic-coding': font('Nanum Gothic Coding', 'monospace'),
            'syne-mono': font('Syne Mono', 'monospace'),
            vt323: font('VT323', 'monospace'),
            'special-elite': font('Special Elite', 'monospace'),
        }),
        contentWidths: Object.freeze({
            wide: Object.freeze({
                label: 'Wide',
                cssValue: 'none',
            }),
            reading: Object.freeze({
                label: 'Reading (750px)',
                cssValue: '750px',
            }),
        }),
        defaults: Object.freeze({
            readingFont: 'roboto',
            monospaceFont: 'jetbrains-mono',
            contentWidth: 'wide',
        }),
        storageKeys: Object.freeze({
            readingFont: 'book-reading-font',
            monospaceFont: 'book-monospace-font',
            contentWidth: 'book-content-width',
        }),
    });

    const fontLoads = new Map();
    window.loadBookGoogleFont = (fontName) => {
        if (fontLoads.has(fontName)) return fontLoads.get(fontName);

        const url = new URL('https://fonts.googleapis.com/css2');
        url.searchParams.set('family', fontName);
        url.searchParams.set('display', 'swap');

        const stylesheet = document.createElement('link');
        stylesheet.rel = 'stylesheet';
        stylesheet.href = url.href;

        const load = new Promise((resolve, reject) => {
            stylesheet.addEventListener('load', resolve, { once: true });
            stylesheet.addEventListener(
                'error',
                () => reject(new Error(`Google Fonts could not load "${fontName}".`)),
                { once: true },
            );
            document.head.append(stylesheet);
        })
            .then(() => document.fonts.load(`16px "${fontName}"`))
            .catch((error) => {
                fontLoads.delete(fontName);
                throw error;
            });

        fontLoads.set(fontName, load);
        return load;
    };
})();
