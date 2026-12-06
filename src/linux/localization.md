# Languages, locales, and input

Linux language support involves several settings that are related but not
interchangeable:

- **Text encoding** determines how text is represented. Modern Linux
  installations generally use UTF-8.
- A **locale** controls conventions such as character handling, sorting,
  dates, numbers, currency, and messages.
- A **display language** controls translated text in a desktop or application
  when the translations are installed and supported.
- A **keyboard layout** maps physical keys to characters and symbols.
- An **input method** supports more complex text entry, such as composing
  characters or entering text phonetically.

The standards and shared terminology are summarized in
[Operating system resources](../resources.md#languages-locales-and-internationalization).
The tools and available language data depend on the distribution, desktop
environment, and applications.

## Inspect locale settings

The `locale` command displays the locale categories currently in effect.
`locale -a` lists locales available on the system:

```sh
locale
locale -a
```

`LANG` supplies the default locale. `LC_CTYPE`, `LC_TIME`, `LC_NUMERIC`,
`LC_COLLATE`, `LC_MONETARY`, and `LC_MESSAGES` can override individual
categories; `LC_ALL`, when set, overrides all categories. A process inherits
these settings from its environment, so a shell, desktop session, service,
or container may have different effective values.

For example, to use a locale for one command without changing the entire
session:

```sh
LC_TIME=de_DE.UTF-8 date
```

Locale names such as `en_US.UTF-8` are common on glibc-based Linux systems,
but names and availability are implementation-specific. A requested locale
must be installed or generated before applications can use it.

## Set a system locale

On systems using systemd, `localectl status` reports system locale and
keyboard defaults. `localectl set-locale` can configure the system default:

```sh
localectl status
localectl list-locales
```

For example, where the locale is available:

```sh
sudo localectl set-locale LANG=en_US.UTF-8
```

This sets a system default; it does not necessarily change an already
running desktop session or install missing translations. Log out and back in
or restart affected services as appropriate.

Locale generation and package names differ by distribution. Debian-based
systems commonly use `locale-gen` and `/etc/locale.gen`; Fedora and other
distributions may provide locale data in separate language packages or use
different tools. Follow the distribution's documentation rather than
assuming one generation procedure applies everywhere. Desktop environments
may also expose per-user language and regional-format settings.

## Language and regional formats

A language selection can affect application messages without changing date
or number formatting. For example, a user may prefer English messages and
regional date and currency conventions from another country. POSIX locale
categories allow some of these preferences to be selected independently.

Applications may use gettext, ICU, toolkit-specific libraries, or their own
translation systems. They can differ in which translations and regional
formats they support. Installing a system locale does not guarantee that an
application has a translation for it.

## Keyboard layouts and input methods

Keyboard layouts are independent of locale settings. A locale does not
automatically install a keyboard layout, and changing a layout does not
translate the desktop.

For systemd-managed defaults, `localectl` can show supported XKB choices:

```sh
localectl list-x11-keymap-layouts
localectl list-x11-keymap-variants in
localectl list-x11-keymap-options
```

On an X11 session, `setxkbmap` can test an available layout and variant for
the current session:

```sh
setxkbmap -query
setxkbmap -layout in -variant bolnagri
```

The example applies the Indian `bolnagri` variant only if it is installed in
the system's XKB data. It is not a universal setting command: it may not
persist across login, and it does not configure every Wayland session.
Desktop environments and Wayland compositors commonly manage keyboard
settings themselves. Use their input settings for a persistent graphical
configuration. Console keymaps are separate from graphical XKB layouts.

An **input method editor (IME)** or composition engine is needed for some
writing systems and input styles. Its configuration may be provided by the
desktop, an input-method framework, or a specific application.

## Hindi keyboard example: Bolnagri

The original notes describe the XKB `in` layout with the `bolnagri` variant
and a phonetic-style mapping for Devanagari. When available, inspect the
layout visually with the desktop's keyboard-layout viewer or test it in a
text editor. The following mapping is specific to that layout and its
version; it is not defined by Unicode or a Linux-wide standard.

In these notes, **Alt** means the right Alt key. `x` indicates a half-form
sequence:

| Character | Keys |
| --- | --- |
| अ, आ, इ, ई, उ, ऊ | Alt+A, Alt+Shift+A, Alt+I, Alt+Shift+I, Alt+U, Alt+Shift+U |
| ए, ऐ, ओ, औ | Alt+E, Alt+Shift+E, Alt+O, Alt+Shift+O |
| अं, अः | Alt+A then backtick; Alt+A then colon |
| क, ख, ग, घ | k, Shift+K, g, Shift+G |
| च, छ, ज, झ, ञ | c, Shift+C, j, Shift+J, Shift+Y |
| ट, ठ, ड, ढ, ण | f, Shift+F, v, Shift+V, Shift+N |
| त, थ, द, ध, न | t, Shift+T, d, Shift+D, n |
| प, फ, ब, भ, म | p, Shift+P, b, Shift+B, m |
| य, र, ल, व, श, स, ष, ह | y, r, l, w, z, s, Shift+S, h |
| क्ष, त्र, ज्ञ | k then x then Shift+S; t then x then r; j then x then Shift+Y |

Key combinations can vary with the installed XKB data, keyboard hardware,
desktop, and modifier configuration. Verify the actual layout rather than
assuming these mappings apply to every Hindi input method.

## Further reading

- [systemd `localectl` manual](https://www.freedesktop.org/software/systemd/man/latest/localectl.html)
- [`locale(1)` manual](https://man7.org/linux/man-pages/man1/locale.1.html)
- [`locale(7)` manual](https://man7.org/linux/man-pages/man7/locale.7.html)
- [GNU gettext: locale environment variables](https://www.gnu.org/software/gettext/manual/html_node/Locale-Environment-Variables.html)
