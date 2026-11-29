# Coy Discover

A swipe-based "Discover" feature. A match happens only when both people like each other, and nobody can see who liked them before that.

Built with Node.js and Express, using JSON files instead of a database. The frontend is not added yet.

## Run it

Needs Node.js 22 or newer.

```bash
cd server
npm install
npm run dev
```

The server runs at `http://localhost:5000`.

## API

| Method | URL        | What it does                      |
| ------ | ---------- | --------------------------------- |
| GET    | `/feed`    | Profiles you have not swiped on   |
| POST   | `/swipe`   | Like or pass a profile            |
| GET    | `/matches` | Your mutual matches, newest first |

Body for `POST /swipe` (`action` is `like` or `pass`):

```json
{ "profileId": 2, "action": "like" }
```

The response has `matched` (`true` or `false`) and `profile` (filled only on a match).

## Demo

- Like profile `2`, `3` or `5` to get a match.
- To start over, put `[]` in `server/src/data/swipes.json`.
