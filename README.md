# Operating Systems

This repository contains an mdBook for operating systems notes and resources.

## Build locally

Install [mdBook](https://rust-lang.github.io/mdBook/) and the
[mdbook-mermaid](https://github.com/badboy/mdbook-mermaid) and
[mdbook-toc](https://github.com/badboy/mdbook-toc) preprocessors:

```sh
cargo install mdbook
cargo install mdbook-mermaid
cargo install mdbook-toc
```

Then serve the book:

```sh
mdbook serve
```

The rendered book is available at `http://localhost:3000`.

Use the gear menu beside the theme button to change content width, reading
font, and monospace font. The reading font also controls Mermaid diagram
labels, while the monospace font applies to inline code in diagrams. Choices
are saved in your browser. Font files load from Google Fonts at runtime, so
the book needs an internet connection to use the selected fonts; fallback
generic fonts are used if Google Fonts cannot be reached.

To build once:

```sh
mdbook build
```

## Publish with GitHub Pages

The GitHub Actions workflow builds the book for pull requests targeting
`main` and deploys it to GitHub Pages after changes are pushed to `main`.
In the repository's **Settings → Pages**, set the build and deployment
source to **GitHub Actions**. The first deployment will publish the site URL
in the workflow run and the repository's Pages settings.

## Update mdBook and Mermaid

Run the update script to install the latest mdBook tools and refresh the
bundled Mermaid assets:

```sh
./scripts/update-book-dependencies.sh
```

The script updates `mdbook`, `mdbook-mermaid`, and `mdbook-toc` through Cargo,
then runs `mdbook-mermaid install .` to refresh the preprocessor assets in the
book.
