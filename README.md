# IT 313 – Campus Connect Announcements

 API endpoints
- `GET /posts` – announcements feed
- `GET /posts/{id}` – one announcement
- `GET /posts/{id}/comments` – replies
- `POST /posts` – create announcement (JSONPlaceholder simulates the response; it does not persist it)

Query keys
- `["announcements"]` – feed
- `["announcement", id]` – one announcement
- `["replies", id]` – replies for one post



 Setup
1. Copy `.env.example` to `.env`.
2. Set `EXPO_PUBLIC_API_URL=https://jsonplaceholder.typicode.com`.
3. Run `npm install`.
4. Run `npx expo start`.
5. Open using Expo Go or an emulator.
