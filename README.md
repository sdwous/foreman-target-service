# foreman-target-service

A small sample service maintained overnight by
[FOREMAN — Night Crew for Code Quality](https://github.com/sdwous/foreman-night-crew).

## Run

```bash
npm start
npm run test
npm run lint
```

## Known tech debt (disclosed on purpose)

This repo is the honest target for the Night Shift hackathon entry. It ships
with real, disclosed debt so the night crew has real work:

- Leftover `console.log` debug lines in `src/`.
- README documents `npm run test` and `npm run lint`, but `package.json`
  does not define those scripts yet (docs drift).
- SonarQube issues are tracked on the project page; fixes arrive as
  `foreman/<fingerprint>` pull requests and only merge when the
  SonarQube quality gate passes.

MIT licensed.
