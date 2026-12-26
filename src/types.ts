export type Announcement = { userId: number; id: number; title: string; body: string };
export type Reply = { postId: number; id: number; name: string; email: string; body: string };
export type RootStackParamList = { Feed: undefined; Details: { id: number } };
