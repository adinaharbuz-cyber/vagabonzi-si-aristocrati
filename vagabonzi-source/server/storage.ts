import { users, type User, type InsertUser, newsletter, type Newsletter, type InsertNewsletter, contacts, type Contact, type InsertContact } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Newsletter methods
  subscribeToNewsletter(data: InsertNewsletter): Promise<Newsletter>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
  getAllSubscribers(): Promise<Newsletter[]>;
  
  // Contact methods
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private newsletterSubscribers: Map<number, Newsletter>;
  private contactMessages: Map<number, Contact>;
  currentUserId: number;
  currentNewsletterId: number;
  currentContactId: number;

  constructor() {
    this.users = new Map();
    this.newsletterSubscribers = new Map();
    this.contactMessages = new Map();
    this.currentUserId = 1;
    this.currentNewsletterId = 1;
    this.currentContactId = 1;
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Newsletter methods
  async subscribeToNewsletter(data: InsertNewsletter): Promise<Newsletter> {
    const id = this.currentNewsletterId++;
    const createdAt = new Date().toISOString();
    const subscriber: Newsletter = { 
      id, 
      email: data.email, 
      name: data.name || null, 
      pets: data.pets || null,
      createdAt 
    };
    this.newsletterSubscribers.set(id, subscriber);
    return subscriber;
  }
  
  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    return Array.from(this.newsletterSubscribers.values()).find(
      (subscriber) => subscriber.email === email,
    );
  }
  
  async getAllSubscribers(): Promise<Newsletter[]> {
    return Array.from(this.newsletterSubscribers.values());
  }
  
  // Contact methods
  async createContact(contactData: InsertContact): Promise<Contact> {
    const id = this.currentContactId++;
    const createdAt = new Date().toISOString();
    const contact: Contact = { ...contactData, id, createdAt };
    this.contactMessages.set(id, contact);
    return contact;
  }
  
  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contactMessages.values());
  }
}

export const storage = new MemStorage();
