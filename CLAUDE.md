# BuraBury design

The [README](README.md) has the setup and the project layout. Read it before you look for where something lives.

## Before every commit

Run `npm run check` and fix what fails until it passes. The pre-commit hook is only the backstop: it skips the tests and the build.

- Fix formatting with `npm run format`, not by hand.
- When the hook stops a commit, fix the cause and commit again. Never use `git commit --no-verify`.

## Commits

Write commit messages as Conventional Commits, with a scope when the change has one: `feat(contact): …`, `fix(hero): …`.

## Dependencies

Add them with plain `npm install <package>`, which saves the exact version.
