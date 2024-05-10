import { MenuItemShared } from "./types";

export type Post = { id: number, item: MenuItemShared, restaurant: string, review: string, rating: number}

export type Profile = { profilePhoto: string, username: string, fullName: string, displayName: string };

export type Stats =  { followers: number, following: number, posts: number };