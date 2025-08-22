import { type EstaApplication, type InsertEstaApplication } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getApplication(id: string): Promise<EstaApplication | undefined>;
  getApplicationByNumber(applicationNumber: string): Promise<EstaApplication | undefined>;
  getApplicationByEmail(email: string): Promise<EstaApplication[]>;
  createApplication(application: InsertEstaApplication): Promise<EstaApplication>;
  updateApplication(id: string, updates: Partial<EstaApplication>): Promise<EstaApplication | undefined>;
  generateApplicationNumber(): Promise<string>;
}

export class MemStorage implements IStorage {
  private applications: Map<string, EstaApplication>;
  private applicationNumbers: Set<string>;

  constructor() {
    this.applications = new Map();
    this.applicationNumbers = new Set();
  }

  async getApplication(id: string): Promise<EstaApplication | undefined> {
    return this.applications.get(id);
  }

  async getApplicationByNumber(applicationNumber: string): Promise<EstaApplication | undefined> {
    return Array.from(this.applications.values()).find(
      (app) => app.applicationNumber === applicationNumber,
    );
  }

  async getApplicationByEmail(email: string): Promise<EstaApplication[]> {
    return Array.from(this.applications.values()).filter(
      (app) => app.email === email,
    );
  }

  async generateApplicationNumber(): Promise<string> {
    let applicationNumber: string;
    do {
      // Generate a 10-digit application number
      applicationNumber = Math.random().toString().slice(2, 12).padStart(10, '0');
    } while (this.applicationNumbers.has(applicationNumber));
    
    this.applicationNumbers.add(applicationNumber);
    return applicationNumber;
  }

  async createApplication(insertApplication: InsertEstaApplication): Promise<EstaApplication> {
    const id = randomUUID();
    const applicationNumber = await this.generateApplicationNumber();
    const now = new Date().toISOString();
    
    const application: EstaApplication = {
      ...insertApplication,
      id,
      applicationNumber,
      createdAt: now,
      updatedAt: now,
      submittedAt: null,
      emailVerified: false,
    };
    
    this.applications.set(id, application);
    return application;
  }

  async updateApplication(id: string, updates: Partial<EstaApplication>): Promise<EstaApplication | undefined> {
    const existing = this.applications.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: EstaApplication = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.applications.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
