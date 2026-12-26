import axios from "axios";
import type { Announcement, Reply } from "../types";
export const api = axios.create({ baseURL: process.env.EXPO_PUBLIC_API_URL ?? "https://jsonplaceholder.typicode.com", timeout: 10000 });
export async function getAnnouncements(): Promise<Announcement[]> { const r = await api.get<Announcement[]>("/posts"); return r.data; }
export async function getAnnouncement(id: number): Promise<Announcement> { const r = await api.get<Announcement>(`/posts/${id}`); if (!r.data?.id) throw new Error("Announcement not found"); return r.data; }
export async function getReplies(id: number): Promise<Reply[]> { const r = await api.get<Reply[]>(`/posts/${id}/comments`); return r.data; }
export type NewAnnouncement = { title: string; body: string; userId: number };
export async function createAnnouncement(input: NewAnnouncement): Promise<Announcement> { const r = await api.post<Announcement>("/posts", input); return r.data; }
