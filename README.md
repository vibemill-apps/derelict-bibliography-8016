# derelict-bibliography-8016

it reads your git diffs and writes commit messages so you don't have to.  
revolutionary, i know.

## what it does

- pipes your staged changes through a thing that spits out conventional commits
- works in pre-commit hooks so you can forget you installed it
- generates messages like "fix: corrected typo in variable name" instead of "asdf"
- also generates messages like "refactor: removed the one thing that worked" — no refunds

## why

because writing "fix stuff" for the 400th time made me feel like a machine, so i built a machine to do it for me.

## how to use

```bash
npm install
# or whatever
```

then pipe your diff through it like the sad little pipeline you are.

## closing thought

this shouldn't exist. but neither should half the repos on my github. 🤷