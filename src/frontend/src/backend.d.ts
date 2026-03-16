import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PoemInput {
    title: string;
    content: string;
    category: string;
}
export interface Poem {
    id: bigint;
    title: string;
    content: string;
    createdAt: bigint;
    category: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addPoem(input: PoemInput): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deletePoem(id: bigint): Promise<void>;
    getAllPoems(): Promise<Array<Poem>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPoem(id: bigint): Promise<Poem | null>;
    getPoemsByCategory(category: string): Promise<Array<Poem>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchPoems(keyword: string): Promise<Array<Poem>>;
    seedPoems(): Promise<void>;
    updatePoem(id: bigint, input: PoemInput): Promise<void>;
}
