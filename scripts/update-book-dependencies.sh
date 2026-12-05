#!/usr/bin/env sh
set -eu

cd "$(dirname "$0")/.."

cargo install mdbook --locked
cargo install mdbook-mermaid --locked
cargo install mdbook-toc --locked
mdbook-mermaid install .
