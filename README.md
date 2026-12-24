# Tharchaw: a private memorial website

A memorial for my cat, Tharchaw (2017–2025). Family and friends sign in to see his photos and videos, light a candle and leave a memory in the guestbook.

**Live site:** https://tharchaw-memorial.vercel.app (private, so only the sign-in page is open)

![The home page: a rainbow over a hill at dusk](docs/home.jpg)

> This is a public copy of the code. His photos, videos, captions and story are private, so sample pictures and text are used here instead.

| Sign-in page | Photo collage |
|---|---|
| ![Sign-in page](docs/sign-in.jpg) | ![Photo collage with sample pictures](docs/photos.jpg) |

## What it does

- A "Rainbow Bridge" scene that moves in layers as you scroll
- A story whose words light up as you read
- A sideways film strip, a drifting photo collage and a full-screen photo viewer
- A video theatre that only downloads a clip when it is played
- A candle to light, and a shared guestbook
- Works on phones, and respects the "reduce motion" setting

## How it stays private

- The server checks the session before it sends any page, photo, video or guestbook message. Only a short allow-list is open.
- The password is never stored, only a salted scrypt hash of it.
- Sessions are signed, HttpOnly cookies that expire after 30 days. A new password signs everyone out.
- Repeated password guesses are slowed down.
- The browser never talks to the database. The key stays on the server, and public database access is switched off.

## Built with

Next.js, React, TypeScript, Motion and Supabase, hosted on Vercel.

## Run it yourself

1. `npm install`
2. `npm run set-password` and choose a name and password
3. `npm run dev`, then open http://localhost:3000

For the guestbook, create a Supabase project, run `guestbook.sql` in its SQL Editor, and add its address and secret key to `.env.local`. Everything else works without it.
