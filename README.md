# react-metrics-board

wanted to learn react by building something i actually needed — a dashboard that doesn't require looker.

## what it does

simple metrics dashboard. configure your KPIs and charts, point it at data, get a dashboard. nothing fancy.

- metric cards with period-over-period change
- line, bar, and area charts via Recharts
- responsive grid layout
- TypeScript throughout

## setup

```bash
npm install
npm run dev
```

## stack

- React 18
- TypeScript
- Vite
- Recharts

## what i learned

this was my first react project so the code isn't pretty. some things:

- `useState` makes way more sense than i expected coming from vanilla JS
- props/types in TypeScript catch a lot of bugs before they happen
- Recharts is excellent for basic charts but customizing axis formats is annoying
- CSS Grid is magic for responsive layouts. spent way too long fighting flexbox before switching
- Vite hot reload is absurdly fast compared to webpack

## next steps

- [ ] data source configuration (connect to actual API)
- [ ] date range picker
- [ ] save dashboard layouts to localStorage
- [ ] dark mode
