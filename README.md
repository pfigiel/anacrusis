# anacrusis

The base new projects start from: the workspace, its tooling and the [coding standards](AGENTS.md)
they share.

## Setting up a new project

Every step a tool can take lives in a script under [`scripts/setup`](scripts/setup); this list holds
their order and the steps no script can take. Each script sets state rather than toggling it, so
running one again is safe and brings back whatever drifted.

1. Create an empty GitHub repository and add it as the `origin` remote.
2. Sign `gh` in to an account that administers the repository, and run `scripts/setup/github.sh`. It
   allows only merge commits, taking their subject from the pull request's title and their body from
   its description.
