# Application installation

Linux software can be installed in several ways. For most users, the safest
and simplest choice is the package manager provided by their distribution.
It installs software from repositories, records which files belong to each
package, and coordinates updates and dependencies.

## On this page

<!-- toc -->

## Package managers

A **package** is a distribution-prepared collection of software and metadata.
The metadata can describe the package version, dependencies, files, and
installation scripts. A package manager uses that information to install,
upgrade, or remove software, and to find compatible versions of required
libraries and other packages.

Packages are usually downloaded from **repositories** (repos): collections
maintained by the distribution or another publisher. The package manager
checks repository metadata and package signatures according to the
distribution's trust configuration. Official repositories are generally the
best default because packages are built for that distribution and receive
updates through its normal process.

> **Note — How package managers verify packages:** Package managers perform
> verification automatically using trusted keys and repository metadata.
> For example, APT verifies signed repository metadata, then checks downloaded
> package files against hashes listed in that metadata. DNF/RPM and pacman
> verify packages using their configured signing-key trust. GPG is a common
> tool for managing OpenPGP keys, which is why Ubuntu repository setup
> instructions may ask you to add a signing key. That key lets APT verify
> metadata from the repository; only add keys and repositories from publishers
> you trust. A checksum alone can detect a mismatch, but a signature connects
> the verification to a trusted key.

### Common distributions and their package managers

The package format and commands differ across distributions. These examples
show common interactive commands; consult the distribution's documentation
for options and system-specific details.

| Distribution family | Package manager | Search | Install | Refresh metadata and upgrade |
| --- | --- | --- | --- | --- |
| Debian and Ubuntu | APT (`.deb`) | `apt search NAME` | `sudo apt install NAME` | `sudo apt update` then `sudo apt upgrade` |
| Fedora | DNF (`.rpm`) | `dnf search NAME` | `sudo dnf install NAME` | `sudo dnf upgrade` |
| Arch Linux | pacman (`.pkg.tar.zst`) | `pacman -Ss NAME` | `sudo pacman -S NAME` | `sudo pacman -Syu` |
| openSUSE | Zypper (`.rpm`) | `zypper search NAME` | `sudo zypper install NAME` | `sudo zypper refresh` then `sudo zypper update` |
| Alpine Linux | apk (`.apk`) | `apk search NAME` | `sudo apk add NAME` | `sudo apk update` then `sudo apk upgrade` |
| Gentoo | Portage / emerge | `emerge --search NAME` | `sudo emerge --ask CATEGORY/NAME` | `sudo emerge --ask --update --deep --newuse @world` |
| Void Linux | XBPS (`.xbps`) | `xbps-query -Rs NAME` | `sudo xbps-install NAME` | `sudo xbps-install -Su` |

`NAME` is a placeholder for a package name. Package names are not always the
same as application names. APT's `update`, for example, refreshes the local
repository index; `upgrade` installs available updates. On Arch, `-Syu`
refreshes repository databases and performs a full system upgrade together.
Avoid partial upgrades on Arch Linux: mixing packages from different system
states is unsupported.

APT and `apt-get` are both current tools. `apt` is designed for interactive
use, while `apt-get` and `apt-cache` remain useful, stable interfaces for
scripts. By contrast, Fedora's older `yum` command has been replaced by DNF;
on current Fedora releases, `yum` may exist as a compatibility command that
forwards to DNF. Prefer `dnf` in new instructions.

### Third-party repositories

The distribution's package manager can often use repositories beyond the
default set. These are useful when a vendor publishes newer versions or
software that the distribution does not package, but they make that
repository an additional source of software and updates.

Examples include:

- **Ubuntu PPAs** are repositories hosted through Launchpad. They are
  associated with Ubuntu releases and are maintained by their publishers,
  not automatically reviewed or supported by Ubuntu.
- [**Fedora COPR**](https://copr.fedorainfracloud.org/coprs/) lets users build
  and publish RPM packages in community repositories. COPR projects are
  maintained by their owners and are not official Fedora repositories.
  Check that the project targets your Fedora release and review its owner
  and package details before enabling it.
- **The openSUSE Build Service (OBS)** can provide packages built for
  particular openSUSE or SUSE releases. Check the project's owner and target
  distribution before adding its repository.
- **Vendor repositories** can provide packages for Debian, Ubuntu, Fedora,
  and other distributions. Follow the vendor's current instructions and
  verify that the repository supports your exact distribution release.

Before adding a repository, check its publisher, supported distribution
versions, signing-key instructions, update policy, and whether it replaces
packages already installed. Do not disable signature checks to make a
repository work. Prefer a publisher's documented, narrowly scoped signing-key
configuration over instructions that grant a key broad trust over every
repository. Remove repositories you no longer use so they do not continue to
affect upgrades.

#### The Arch User Repository

The **Arch User Repository (AUR)** is a community-maintained collection of
build recipes called `PKGBUILD`s. It is not an official Arch repository, and
the recipes are not prebuilt packages vetted by Arch maintainers. An AUR
helper can automate downloading, building, and installing recipes, but it
does not make them inherently trustworthy.

Before building an AUR package, read its `PKGBUILD` and related files to see
where source code comes from and what commands will run. Build as an
unprivileged user, as intended by the tools; do not run an unfamiliar
`PKGBUILD` or helper as root. The user is responsible for reviewing updates
and rebuilding packages when needed.

## Cross-distribution application formats

Several application formats aim to make the same application available across
multiple Linux distributions. They coexist with distribution packages rather
than replacing the system package manager. Packaging and sandbox settings
still matter: “universal” does not guarantee that an application bundles
every dependency, is isolated, or updates securely.

### Flatpak

Flatpak packages desktop applications and can use shared **runtimes** for
common libraries. This avoids requiring a separate copy of every library in
each application while allowing an app to use runtime versions other than the
ones supplied by the host distribution.

Flatpak applications are installed from **remotes**. Flathub is a popular
remote, but it is a separate publishing service, not the same thing as a
distribution's official repositories. An application can request access to
files, devices, or other system services; the available isolation depends on
the permissions it requests and the desktop environment.

Common commands include:

```sh
flatpak remotes
flatpak search NAME
flatpak install flathub APP_ID
flatpak update
flatpak uninstall APP_ID
```

`APP_ID` is the application's Flatpak identifier, which can differ from its
display name. Install Flatpak and configure a remote using the instructions
for your distribution and the application publisher.

### AppImage

An AppImage is a downloadable executable image intended to run without a
traditional package installation. Download it from the official project
source, verify its signature or checksum when provided, and grant execute
permission if necessary:

```sh
chmod +x application.AppImage
./application.AppImage
```

AppImages are not automatically updated by APT, DNF, or another distribution
package manager. Update behavior varies by publisher and AppImage tooling.
They can still depend on compatible system components, and making a file
executable does not verify that it is safe.

### Snap

Snap is Canonical's application packaging and delivery system. A **snap**
packages an application and some of its dependencies, while the `snapd`
service manages installation, confinement, and updates. Snap packages are
distributed through the Snap Store by default. Some distributions include
Snap support by default; others require users to install and configure
`snapd`.

Snaps generally refresh automatically. Confinement can limit application
access to parts of the system, but the effective access depends on the snap's
declared interfaces and the system configuration. Snap is a widely used
cross-distribution option, but it is not supported or preferred by every
distribution. Check your distribution's policy and the publisher's
instructions before choosing it.

Common commands include:

```sh
snap find NAME
sudo snap install PACKAGE
snap list
sudo snap refresh
sudo snap remove PACKAGE
```

## Building and installing from source

When a project does not provide a suitable package, it may offer source code
that you can build locally. This is more hands-on than installing a package:
you may need compilers and development libraries, and the resulting install
may not be tracked by your distribution's package manager. Start with the
project's official documentation and check whether it recommends a package,
release archive, or source build.

### Common project files and tools

Look in the downloaded source directory for `README`, `INSTALL`,
`CONTRIBUTING`, or project-specific build documentation. Build systems often
leave recognizable files:

- `configure` or `configure.ac` commonly indicates Autotools; generated
  source archives often include a `configure` script.
- `Makefile` describes targets for `make`, but does not by itself identify
  how dependencies or installation are managed.
- `CMakeLists.txt` indicates CMake, which can generate build files for
  different build tools.
- `meson.build` indicates Meson, commonly paired with Ninja.
- Language-specific manifests such as `Cargo.toml`, `pyproject.toml`, or
  `package.json` use their own build and installation workflows.

Install build dependencies using your distribution's package manager. Names
vary between distributions: a project may need a compiler, a build tool, and
development packages for libraries. Follow the project's instructions rather
than guessing dependencies or downloading libraries from unrelated sites.

### A common Autotools workflow

Some source releases use the familiar `configure` and `make` commands. From
the extracted project directory, inspect its instructions first, then a common
workflow is:

```sh
./configure --help
./configure --prefix="$HOME/.local"
make
make check
make install
```

This example installs under the current user's home directory, not into
system directories. The project may use different options or may not provide
`make check`; follow its documentation. For a system-wide installation, the
project's instructions may require administrator privileges for the install
step, but do not run the configure script or build itself as root.

### CMake and Meson examples

For a project with `CMakeLists.txt`, an out-of-source build often looks like:

```sh
cmake -S . -B build -DCMAKE_INSTALL_PREFIX="$HOME/.local"
cmake --build build
ctest --test-dir build
cmake --install build
```

For a project with `meson.build`, a typical workflow is:

```sh
meson setup build --prefix="$HOME/.local"
meson compile -C build
meson test -C build
meson install -C build
```

These are examples, not universal commands. Build options, tests, and install
targets vary by project. Avoid blindly running `sudo make install`: it can
copy files outside the package manager's records, overwrite managed files,
and make later removal or upgrades difficult. Prefer a distribution package
or a project-supported package-building method when available. Keep the
source directory and build notes so you can reproduce, update, or remove the
software deliberately.

## Verifying downloaded files

When downloading an installer, archive, or AppImage directly from the
internet, check the publisher's verification instructions before running it.
A **checksum** is a useful first check that the downloaded bytes match a
published file. A **digital signature** can additionally help establish who
published it, provided you have a trustworthy way to identify the signing
key. They answer different questions, and a publisher may offer one, both, or
neither.

### Checksums for downloaded files

A checksum is a value computed from a file. Download the checksum from the
publisher's official release page or another trusted source, then calculate
the digest of the downloaded file. For example:

```sh
sha256sum application.tar.gz
```

Compare the output with the publisher's SHA-256 value. If the publisher
provides a `SHA256SUMS` file with standard `sha256sum` entries, download it
and check the file with:

```sh
sha256sum --check SHA256SUMS
```

A matching checksum shows that the file matches the checksum you obtained;
it does **not** by itself prove who published the file. If an attacker can
replace both the download and the checksum (for example, on the same
compromised page), they can make the values match. Use a checksum from a
trusted source, and prefer a signed checksum file when the publisher offers
one. MD5 is not suitable for security checks against deliberate tampering;
prefer SHA-256 or a stronger digest recommended by the publisher.
