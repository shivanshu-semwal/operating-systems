# User environment and applications

A Linux user environment is the collection of programs and settings a user
works with after login. It can be a graphical desktop, a command-line shell,
or both. The exact software and defaults depend on the distribution and
choices made during installation.

## On this page

<!-- toc -->

## Shells and command-line sessions

A **shell** reads commands and starts programs. Bash, Zsh, and Fish are
popular interactive shells; a system may provide additional shells for
scripts or specialized uses. A shell is not the kernel: it is a userspace
program that asks the operating system to perform work.

The shell keeps an **environment** of variables that child processes can
inherit. Common examples include `PATH`, which helps locate executable
commands, and `HOME`, which usually identifies the user's home directory.
The current working directory is process state rather than an environment
variable, though shells can expose it through variables such as `PWD`.

```sh
printf '%s\n' "$SHELL"
printf '%s\n' "$PATH"
env
```

Shell startup files differ between login and interactive shells and between
shell implementations. Put configuration in the appropriate file for the
shell you use; avoid replacing `PATH` without preserving its existing
entries.

## Graphical desktops

Linux distributions can provide different **desktop environments**, such as
GNOME, KDE Plasma, Xfce, or others. A desktop environment typically combines
panels, settings tools, session management, and default applications.
Applications can often run across different environments, though appearance
and integration may vary. See the dedicated guides to
[how Linux desktop environments work](desktop-environments/architecture.md),
[GNOME](desktop-environments/gnome.md) and
[KDE Plasma](desktop-environments/kde-plasma.md) for their architecture,
configuration, secret storage, and history.

Graphical sessions commonly use either X11 or Wayland display protocols.
A display server or compositor coordinates screen output and input with
applications. A login manager may start the graphical session, but command
line systems and servers may have no graphical session at all. The
architecture chapter illustrates how these components fit together.

## User configuration and data

The Filesystem Hierarchy Standard and the XDG Base Directory Specification
describe common locations for system and per-user files. Many applications
use directories such as:

- `~/.config` for user configuration.
- `~/.local/share` for user-specific application data.
- `~/.cache` for data that applications can recreate.

Environment variables including `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, and
`XDG_CACHE_HOME` can change these locations. If unset, applications commonly
use the defaults shown above. See
[Linux directory structure](filesystems/directory-structure.md) for more
about the filesystem layout.

## Fonts and text rendering

Linux applications usually ask for a font by family name and use a font
rendering and matching system to find an installed font. **Fontconfig** is
commonly used by desktop applications to discover fonts and match generic
families such as `serif`, `sans-serif`, and `monospace`. Desktop environments
may also provide graphical font settings.

Install fonts from your distribution's repositories when possible. Fonts
installed for one user are commonly placed under `~/.local/share/fonts`;
system-wide font locations include `/usr/local/share/fonts`, while
distribution-managed font packages commonly install under `/usr/share/fonts`.
The exact paths and package names can vary by distribution. See
[Linux directory structure](filesystems/directory-structure.md) for these
locations.

Fontconfig configuration can be placed in `~/.config/fontconfig/fonts.conf`
for a user's preferences. A configuration can choose preferred fonts for
generic families; for example:

```xml
<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <alias>
    <family>serif</family>
    <prefer>
      <family>Noto Serif</family>
    </prefer>
  </alias>
  <alias>
    <family>sans-serif</family>
    <prefer>
      <family>Noto Sans</family>
    </prefer>
  </alias>
  <alias>
    <family>monospace</family>
    <prefer>
      <family>Noto Sans Mono</family>
    </prefer>
  </alias>
  <alias binding="strong">
    <family>emoji</family>
    <prefer>
      <family>Noto Color Emoji</family>
    </prefer>
  </alias>
</fontconfig>
```

The named fonts must be installed for Fontconfig to use them; substitute
families available on your system if needed. The `emoji` alias helps
applications that request the generic emoji family, but emoji fallback can
also depend on the application and toolkit.

Useful Fontconfig commands include:

```sh
fc-list : family
fc-match sans-serif
fc-match emoji
fc-cache -f
```

`fc-list` lists fonts Fontconfig can find, `fc-match` shows the font selected
for a family request, and `fc-cache -f` rebuilds font caches. After installing
or changing fonts, an application may need to be restarted before it picks up
the change.

## Applications and desktop integration

Applications can be started from a shell, a desktop menu, a file manager, or
another application. Desktop entry files provide metadata used by menus and
application launchers; system-wide entries are commonly installed under
`/usr/share/applications`, with user-specific entries under
`~/.local/share/applications`.

Installing software and choosing where it comes from are covered in
[Application installation](application-installation.md). Applications may
use shared services such as D-Bus to communicate with one another or with
desktop components. The available services depend on the session and
distribution.

Language, regional-format, and keyboard settings are covered in
[Languages, locales, and input](localization.md).
