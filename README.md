# NoteHub • Authentication and profiles

A session-aware Next.js client with sign-up, sign-in, protected notes, a profile editor and logout. Route handlers forward cookies to the GoIT API. Zustand handles user state, and the server checks access to private pages.

## Getting started

1. Use Node.js 22.12 or later and run `npm ci`.
2. Set `NEXT_PUBLIC_API_URL=http://localhost:3000` in an untracked `.env.local`. In Vercel set it to the production origin without a trailing slash and redeploy. Do not put session tokens in frontend variables. [API reference](https://notehub-api.goit.study/docs).
3. Run `npm run dev` and open the local URL printed by the framework.

## Checks

Run `npm run lint` and `npm run build`. Use `npm run start` for the production build.

In a signed-out session, check that /profile redirects to /sign-in. Use a test account to check profile editing, private search and sign-out. After logout, revisit /notes/filter/all.

## Credits

[Roman Havryliuk](https://github.com/emepics) • GoIT module 9. [GoIT styles and course resources](https://github.com/goitacademy/react-notehub-styles) are credited in GOIT-LICENSE.txt.
