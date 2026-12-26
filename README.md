# IT 313 – Campus Connect Announcements

Learning starter for Laboratory 12. Read, test, and explain the code yourself.

## API endpoints
- `GET /posts` – announcements feed
- `GET /posts/{id}` – one announcement
- `GET /posts/{id}/comments` – replies
- `POST /posts` – create announcement (JSONPlaceholder simulates the response; it does not persist it)

## Query keys
- `["announcements"]` – feed
- `["announcement", id]` – one announcement
- `["replies", id]` – replies for one post

Details queries use `staleTime: 60_000`. After posting, invalidate `["announcements"]`.

## Setup
1. Copy `.env.example` to `.env`.
2. Set `EXPO_PUBLIC_API_URL=https://jsonplaceholder.typicode.com`.
3. Run `npm install`.
4. Run `npx expo start`.
5. Open using Expo Go or an emulator.

## Video checklist
Test `GET /posts` and `GET /posts/1/comments` in a browser/Postman and show JSON. Demonstrate search, refresh, details, cached reopening, POST, network error + Retry, empty search, and invalid ID 9999. Record an edited video no longer than 20 minutes.

## Reminder
Use this as a learning starter. Follow the lab's originality rule: understand, adapt, and explain your own work.
