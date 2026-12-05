(() => {
    const menuBar = document.getElementById('mdbook-menu-bar');
    const themeButton = document.getElementById('mdbook-theme-toggle');
    const leftButtons = menuBar?.querySelector('.left-buttons');

    if (!menuBar || !themeButton || !leftButtons) {
        console.error('Unable to initialize reading settings: mdBook menu was not found.');
        return;
    }

    const preferences = window.bookPreferenceConfig;
    const allowedValues = {
        readingFont: preferences.readingFonts,
        monospaceFont: preferences.monospaceFonts,
        contentWidth: preferences.contentWidths,
    };

    const wrapper = document.createElement('div');
    wrapper.className = 'book-settings';

    const button = document.createElement('button');
    button.id = 'book-settings-toggle';
    button.className = 'icon-button';
    button.type = 'button';
    button.title = 'Reading settings';
    button.setAttribute('aria-label', 'Reading settings');
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'book-settings-popup');
    button.innerHTML = '<span class="fa-svg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19.14 12.94a7.5 7.5 0 0 0 .05-.94 7.5 7.5 0 0 0-.05-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.61-.22l-2.39.96a7.1 7.1 0 0 0-1.63-.94l-.36-2.54A.49.49 0 0 0 13.89 2h-3.78a.49.49 0 0 0-.49.42L9.26 4.96c-.59.23-1.14.55-1.63.94l-2.39-.96a.5.5 0 0 0-.61.22L2.71 8.48a.5.5 0 0 0 .12.64l2.03 1.58a7.5 7.5 0 0 0-.05.94c0 .32.02.63.05.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.12.21.37.29.61.22l2.39-.96c.49.39 1.04.71 1.63.94l.36 2.54c.04.24.25.42.49.42h3.78c.24 0 .45-.18.49-.42l.36-2.54c.59-.23 1.14-.55 1.63-.94l2.39.96c.24.09.49 0 .61-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/></svg></span>';

    const panel = document.createElement('section');
    panel.id = 'book-settings-popup';
    panel.className = 'book-settings-popup';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'book-settings-heading');
    panel.hidden = true;
    const optionsMarkup = (options) => Object.entries(options)
        .map(([value, option]) => `<option value="${value}">${option.label}</option>`)
        .join('');
    panel.innerHTML = `
        <h2 id="book-settings-heading">Reading settings</h2>
        <div class="book-settings-field">
            <label for="book-content-width">Content width</label>
            <select id="book-content-width">
                ${optionsMarkup(preferences.contentWidths)}
            </select>
        </div>
        <div class="book-settings-field">
            <label for="book-reading-font">Reading font</label>
            <select id="book-reading-font">
                ${optionsMarkup(preferences.readingFonts)}
            </select>
        </div>
        <div class="book-settings-field">
            <label for="book-monospace-font">Monospace font</label>
            <select id="book-monospace-font">
                ${optionsMarkup(preferences.monospaceFonts)}
            </select>
        </div>
        <p class="book-settings-status" role="status" aria-live="polite"></p>
    `;

    wrapper.append(button, panel);
    themeButton.after(wrapper);

    const status = panel.querySelector('.book-settings-status');
    const controls = {
        readingFont: panel.querySelector('#book-reading-font'),
        monospaceFont: panel.querySelector('#book-monospace-font'),
        contentWidth: panel.querySelector('#book-content-width'),
    };
    const cssVariables = {
        readingFont: '--book-reading-font',
        monospaceFont: '--book-monospace-font',
        contentWidth: '--book-content-width',
    };

    function readPreference(name) {
        try {
            const value = window.localStorage.getItem(preferences.storageKeys[name]);
            if (Object.prototype.hasOwnProperty.call(allowedValues[name], value)) return value;
            if (value !== null) window.localStorage.removeItem(preferences.storageKeys[name]);
            return preferences.defaults[name];
        } catch (error) {
            status.textContent = `Could not read saved preferences: ${error.message}`;
            return preferences.defaults[name];
        }
    }

    function applyPreference(name, value, persist = false) {
        const selected = Object.prototype.hasOwnProperty.call(allowedValues[name], value)
            ? value
            : preferences.defaults[name];
        const option = allowedValues[name][selected];
        document.documentElement.style.setProperty(
            cssVariables[name],
            option.family ?? option.cssValue,
        );
        controls[name].value = selected;

        if (name === 'monospaceFont') {
            window.loadBookGoogleFont(option.googleFamily).catch((error) => {
                const message = `Unable to load Google Font "${option.label}"; using a fallback.`;
                status.textContent = message;
                console.error(message, error);
            });
        }

        if (persist) {
            let saved = false;
            try {
                window.localStorage.setItem(preferences.storageKeys[name], selected);
                status.textContent = '';
                saved = true;
            } catch (error) {
                const message = name === 'readingFont'
                    ? 'Page text updated, but Mermaid cannot save the selected font'
                    : 'Setting applied, but could not be saved';
                status.textContent = `${message}: ${error.message}`;
            }
            if (name === 'readingFont' && saved) {
                window.location.reload();
            } else if (name === 'readingFont') {
                window.loadBookGoogleFont(option.googleFamily).catch((error) => {
                    const message = `Unable to load Google Font "${option.label}"; using a fallback.`;
                    status.textContent = message;
                    console.error(message, error);
                });
            }
        }
    }

    for (const name of Object.keys(controls)) {
        applyPreference(name, readPreference(name));
        controls[name].addEventListener('change', () => {
            applyPreference(name, controls[name].value, true);
        });
    }

    function closePanel(returnFocus = false) {
        panel.hidden = true;
        button.setAttribute('aria-expanded', 'false');
        if (returnFocus) button.focus();
    }

    button.addEventListener('click', () => {
        const opening = panel.hidden;
        panel.hidden = !opening;
        button.setAttribute('aria-expanded', String(opening));
        if (opening) controls.contentWidth.focus();
    });

    document.addEventListener('click', (event) => {
        if (!wrapper.contains(event.target)) closePanel();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !panel.hidden) {
            closePanel(true);
        }
    });
})();
