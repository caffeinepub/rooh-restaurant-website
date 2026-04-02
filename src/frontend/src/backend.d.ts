import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export interface Reservation {
    id: Id;
    date: string;
    name: string;
    specialRequests: string;
    createdAt: Timestamp;
    time: string;
    email: string;
    phone: string;
    numberOfGuests: bigint;
}
export interface EventOffering {
    id: Id;
    title: string;
    features: Array<string>;
    createdAt: Timestamp;
    description: string;
    imageUrl: string;
}
export interface MenuItem {
    id: Id;
    name: string;
    createdAt: Timestamp;
    isAvailable: boolean;
    description: string;
    category: string;
    price: string;
}
export interface EventEnquiry {
    id: Id;
    guestCount: bigint;
    name: string;
    createdAt: Timestamp;
    email: string;
    message: string;
    preferredDate: string;
    phone: string;
    eventType: string;
}
export interface ContactMessage {
    id: Id;
    subject: string;
    name: string;
    createdAt: Timestamp;
    email: string;
    message: string;
}
export type Id = bigint;
export interface GalleryItem {
    id: Id;
    createdAt: Timestamp;
    caption: string;
    category: string;
    image: ExternalBlob;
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
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createContactMessage(name: string, email: string, subject: string, message: string): Promise<Id>;
    createEventEnquiry(name: string, email: string, phone: string, eventType: string, preferredDate: string, guestCount: bigint, message: string): Promise<Id>;
    createEventOffering(title: string, description: string, features: Array<string>, imageUrl: string): Promise<Id>;
    createGalleryItem(image: ExternalBlob, caption: string, category: string): Promise<Id>;
    createMenuItem(category: string, name: string, description: string, price: string, isAvailable: boolean): Promise<Id>;
    createReservation(name: string, email: string, phone: string, date: string, time: string, numberOfGuests: bigint, specialRequests: string): Promise<Id>;
    deleteEventOffering(id: Id): Promise<void>;
    deleteGalleryItem(id: Id): Promise<void>;
    deleteMenuItem(id: Id): Promise<void>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllEventEnquiries(): Promise<Array<EventEnquiry>>;
    getAllEventOfferings(): Promise<Array<EventOffering>>;
    getAllGalleryItems(): Promise<Array<GalleryItem>>;
    getAllMenuItems(): Promise<Array<MenuItem>>;
    getAllReservations(): Promise<Array<Reservation>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getGalleryItemsByCategory(category: string): Promise<Array<GalleryItem>>;
    getMenuItemsByCategory(category: string): Promise<Array<MenuItem>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateEventOffering(id: Id, title: string, description: string, features: Array<string>, imageUrl: string): Promise<void>;
    updateGalleryItem(id: Id, caption: string, category: string): Promise<void>;
    updateMenuItem(id: Id, category: string, name: string, description: string, price: string, isAvailable: boolean): Promise<void>;
}
