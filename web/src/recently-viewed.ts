import { useEffect, useRef, useState } from "react";
import { getPreference, setPreference, watchPreference } from "@freeappstore/sdk/persist";
import { CATALOG, catalogBySlug, catalogSong, identity, songSlug } from "./catalog";
import type { Song } from "./music";

export interface RecentView { id: string; viewedAt: number }
export const RECENT_LIMIT = 30;
// Account ids look like "gh:123", and SDK preference keys cannot hold a colon.
export const recentPreferenceKey = (account?: string) => `recent.${account ? `user.${account.replace(":", ".")}` : "guest"}`;
export function validRecentViews(value: unknown): value is RecentView[] {
  return Array.isArray(value) && value.length <= RECENT_LIMIT && value.every((item) =>
    item && typeof item === "object" && typeof item.id === "string" &&
    /^(catalog|saved):.+/.test(item.id) && item.id.length <= 500 &&
    typeof item.viewedAt === "number" && Number.isFinite(item.viewedAt) && item.viewedAt >= 0 &&
    Object.keys(item).every((key) => key === "id" || key === "viewedAt"));
}
export function recentIdentity(song: Song) {
  const entry = catalogBySlug(songSlug(song));
  return entry ? `catalog:${entry.id}` : `saved:${song.id}`;
}
export function rememberView(views: RecentView[], id: string, now = Date.now()): RecentView[] {
  return [{ id, viewedAt: Math.max(now, ...views.map((view) => view.viewedAt + 1)) },
    ...views.filter((view) => view.id !== id).sort((a, b) => b.viewedAt - a.viewedAt)]
    .filter((view, index, all) => all.findIndex((other) => other.id === view.id) === index)
    .slice(0, RECENT_LIMIT);
}
// Resolve against today's library/catalog; history never stores a lyric copy.
export function recentSongs(views: RecentView[], songs: Song[]): Song[] {
  return [...views].sort((a, b) => b.viewedAt - a.viewedAt).flatMap((view) => {
    if (view.id.startsWith("saved:")) {
      const song = songs.find((item) => item.id === view.id.slice(6));
      return song ? [song] : [];
    }
    const entry = CATALOG.find((item) => item.id === view.id.slice(8));
    if (!entry) return [];
    const saved = songs.find((item) => recentIdentity(item) === view.id || identity(item.title, item.artist) === identity(entry.title, entry.artist));
    return [saved ?? catalogSong(entry)];
  }).filter((song, index, all) => all.findIndex((other) => recentIdentity(other) === recentIdentity(song)) === index);
}

type Auth = { user: { id: string } | null; onChange: (listener: (user: { id: string } | null) => void) => () => void };
function read(key: string): RecentView[] {
  const result = getPreference("chordbook", key, validRecentViews);
  return result.ok ? result.value ?? [] : [];
}
export function useRecentlyViewed(auth?: Auth) {
  const [scope, setScope] = useState(() => recentPreferenceKey(auth?.user?.id));
  const [views, setViews] = useState(() => read(scope));
  const current = useRef({ scope, views });
  const active = useRef<string | null>(null);
  const navigation = useRef<string[] | null>(null);
  useEffect(() => auth?.onChange((user) => {
    const key = recentPreferenceKey(user?.id);
    if (key === current.current.scope) return;
    const next = read(key);
    current.current = { scope: key, views: next };
    active.current = null;
    navigation.current = null;
    setScope(key); setViews(next);
  }), [auth]);
  useEffect(() => watchPreference("chordbook", scope, () => {
    if (current.current.scope !== scope) return;
    const next = read(scope);
    current.current.views = next;
    setViews(next);
  }), [scope]);
  const enter = (song: Song, automatic = false) => {
    if (!automatic) navigation.current = null;
    const id = recentIdentity(song);
    if (active.current === id) return;
    active.current = id;
    const key = current.current.scope;
    const stored = getPreference("chordbook", key, validRecentViews);
    const next = rememberView(stored.ok ? stored.value ?? [] : current.current.views, id);
    current.current.views = next;
    setViews(next);
    setPreference("chordbook", key, next, validRecentViews);
  };
  const next = (song: Song, songs: Song[]) => {
    // Keep the play order stable while each opening updates the visible recency.
    // Resolve identities again so edits and deletions never leave stale songs.
    navigation.current ??= recentSongs(current.current.views, songs).map(recentIdentity);
    const order = navigation.current;
    const pool = recentSongs(order.map((id, index) => ({ id, viewedAt: order.length - index })), songs);
    return pool[(pool.findIndex((item) => recentIdentity(item) === recentIdentity(song)) + 1) % pool.length];
  };
  return { views, enter, next, leave: () => { active.current = null; navigation.current = null; } };
}
