# Coy Discover

**Assignment ~ Siddharth Reddy**

A swipe-based "Discover" tab. A match happens only when both people like each other, and the app never shows who liked you before that.

**Built with:** Next.js, Tailwind CSS, shadcn/ui and Motion on the frontend. Node.js and Express on the backend, with JSON files instead of a database.

## Screenshots

### Mobile

| Discover | It's a match! | Matches |
| :---: | :---: | :---: |
| <img src="https://res.cloudinary.com/dtgf2auzt/image/upload/v1795947690/iPhone-14-PRO-localhost_omxa9l.png" alt="Discover tab on a phone" width="250"> | <img src="https://res.cloudinary.com/dtgf2auzt/image/upload/v1795947689/iPhone-14-PRO-localhost_1_esazda.png" alt="It's a match screen on a phone" width="250"> | <img src="https://res.cloudinary.com/dtgf2auzt/image/upload/v1795947689/iPhone-14-PRO-localhost_2_eh66w7.png" alt="Matches tab on a phone" width="250"> |

### Desktop: like and pass

| Like (green) | Pass (red) |
| :---: | :---: |
| <img src="https://res.cloudinary.com/dtgf2auzt/image/upload/c_crop,x_614,y_152,w_620,h_630/v1795947755/Screenshot_2026-11-29_154903_zbbjgv.png" alt="Swiping right to like on desktop" width="380"> | <img src="https://res.cloudinary.com/dtgf2auzt/image/upload/c_crop,x_614,y_152,w_620,h_630/v1795947755/Screenshot_2026-11-29_154845_jtkujj.png" alt="Swiping left to pass on desktop" width="380"> |

## Run it

Needs Node.js 22 or newer. Use two terminals, both starting in the project folder.

**Terminal 1: backend** (`http://localhost:5000`)

```bash
cd server
npm install
npm run dev
```

**Terminal 2: frontend** (`http://localhost:3000`)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:3000/discover`.

## How to use it

- **Swipe:** drag a card right to like or left to pass. On desktop you can also use the two buttons.
- **Match:** the "It's a match!" screen appears when the like is mutual.
- **Matches tab:** lists all your matches, newest first.
- Swipes are saved, so a swiped profile does not come back after a reload.

## Who can you match with?

For testing the demo. These 10 profiles have already liked you, so like any of them to get a match.

| Name   | Card number | Profile id |
| ------ | ----------- | ---------- |
| Ira    | 5th         | 28         |
| Samar  | 9th         | 24         |
| Nisha  | 12th        | 21         |
| Ananya | 16th        | 17         |
| Dev    | 19th        | 14         |
| Priya  | 22nd        | 11         |
| Vihaan | 25th        | 8          |
| Ishita | 28th        | 5          |
| Meera  | 30th        | 3          |
| Rohan  | 31st        | 2          |

Card numbers are counted from a fresh start. **Quickest test:** pass the first 4 cards, then like Ira.

**Start over:** put `[]` in `server/src/data/swipes.json` and refresh the page.

## API

| Method | URL        | What it does                      |
| ------ | ---------- | --------------------------------- |
| GET    | `/feed`    | Profiles you have not swiped on   |
| POST   | `/swipe`   | Like or pass a profile            |
| GET    | `/matches` | Your mutual matches, newest first |

Body for `POST /swipe` (`action` is `like` or `pass`):

```json
{ "profileId": 28, "action": "like" }
```

The response has `matched` (`true` or `false`) and `profile` (filled only on a match).

## Folders

```
client/   Next.js app (pages in app/, components in components/discover/)
server/   Express API (routes, controllers, services and JSON data in src/)
```
