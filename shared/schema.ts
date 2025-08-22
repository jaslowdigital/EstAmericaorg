import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, integer, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const estaApplications = pgTable("esta_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicationNumber: varchar("application_number").unique(),
  status: varchar("status").notNull().default("draft"), // draft, submitted, approved, denied
  
  // Passport Information
  familyName: text("family_name").notNull(),
  givenName: text("given_name").notNull(),
  passportNumber: text("passport_number").notNull(),
  passportIssuingCountry: text("passport_issuing_country").notNull(),
  passportIssueDate: text("passport_issue_date").notNull(),
  passportExpirationDate: text("passport_expiration_date").notNull(),
  
  // Personal Information
  sex: text("sex").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  cityOfBirth: text("city_of_birth").notNull(),
  countryOfBirth: text("country_of_birth").notNull(),
  countryOfCitizenship: text("country_of_citizenship").notNull(),
  nationalId: text("national_id"),
  
  // Other Citizenship
  hasOtherCitizenshipNow: boolean("has_other_citizenship_now").notNull(),
  hasOtherCitizenshipEver: boolean("has_other_citizenship_ever").notNull(),
  otherCitizenshipDetails: text("other_citizenship_details"),
  
  // Contact Information
  email: text("email").notNull(),
  phoneNumber: text("phone_number"),
  homeAddress: json("home_address"),
  
  // Employment Information
  employment: json("employment"),
  
  // Travel Information
  usAddress: json("us_address"),
  usPointOfContact: json("us_point_of_contact"),
  carrierInfo: json("carrier_info"),
  
  // Eligibility Questions (all boolean)
  eligibilityAnswers: json("eligibility_answers"),
  
  // Application metadata
  createdAt: text("created_at").default(sql`NOW()`),
  updatedAt: text("updated_at").default(sql`NOW()`),
  submittedAt: text("submitted_at"),
  emailVerified: boolean("email_verified").default(false),
});

export const insertEstaApplicationSchema = createInsertSchema(estaApplications).omit({
  id: true,
  applicationNumber: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertEstaApplication = z.infer<typeof insertEstaApplicationSchema>;
export type EstaApplication = typeof estaApplications.$inferSelect;

// Form step schemas for validation
export const passportInfoSchema = z.object({
  familyName: z.string().min(1, "Family name is required"),
  givenName: z.string().min(1, "Given name is required"),
  passportNumber: z.string().min(1, "Passport number is required"),
  passportIssuingCountry: z.string().min(1, "Issuing country is required"),
  passportIssueDate: z.string().min(1, "Issue date is required"),
  passportExpirationDate: z.string().min(1, "Expiration date is required"),
  countryOfCitizenship: z.string().min(1, "Country of citizenship is required"),
  nationalId: z.string().optional(),
});

export const personalInfoSchema = z.object({
  sex: z.enum(["M", "F"]),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  cityOfBirth: z.string().min(1, "City of birth is required"),
  countryOfBirth: z.string().min(1, "Country of birth is required"),
  hasOtherCitizenshipNow: z.boolean(),
  hasOtherCitizenshipEver: z.boolean(),
  otherCitizenshipDetails: z.string().optional(),
});

export const contactInfoSchema = z.object({
  email: z.string().email("Valid email is required"),
  emailConfirm: z.string().email("Valid email confirmation is required"),
  phoneNumber: z.string().optional(),
  homeAddress: z.object({
    street: z.string().min(1, "Street address is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State/Province is required"),
    postalCode: z.string().min(1, "Postal code is required"),
    country: z.string().min(1, "Country is required"),
  }),
}).refine((data) => data.email === data.emailConfirm, {
  message: "Email addresses must match",
  path: ["emailConfirm"],
});

export const employmentInfoSchema = z.object({
  currentEmployer: z.string().min(1, "Current employer is required"),
  employerAddress: z.object({
    street: z.string().min(1, "Employer street address is required"),
    city: z.string().min(1, "Employer city is required"),
    state: z.string().min(1, "Employer state/province is required"),
    postalCode: z.string().min(1, "Employer postal code is required"),
    country: z.string().min(1, "Employer country is required"),
  }),
  employerPhone: z.string().min(1, "Employer phone is required"),
  occupation: z.string().min(1, "Occupation is required"),
});

export const travelInfoSchema = z.object({
  usAddress: z.object({
    street: z.string().min(1, "US street address is required"),
    city: z.string().min(1, "US city is required"),
    state: z.string().min(1, "US state is required"),
    postalCode: z.string().min(1, "US postal code is required"),
  }),
  usPointOfContact: z.object({
    name: z.string().min(1, "US contact name is required"),
    phone: z.string().min(1, "US contact phone is required"),
    email: z.string().email("Valid US contact email is required"),
  }),
  carrierInfo: z.object({
    airline: z.string().min(1, "Airline is required"),
    flightNumber: z.string().min(1, "Flight number is required"),
    departureCity: z.string().min(1, "Departure city is required"),
  }),
});

export const eligibilityQuestionsSchema = z.object({
  communicableDisease: z.boolean(),
  mentalDisorder: z.boolean(),
  drugAbuser: z.boolean(),
  arrestedOrConvicted: z.boolean(),
  violatedVisa: z.boolean(),
  deniedVisa: z.boolean(),
  deportedOrRemoved: z.boolean(),
  overstayedVisa: z.boolean(),
  workedWithoutAuth: z.boolean(),
  espionageOrSabotage: z.boolean(),
  terroristActivities: z.boolean(),
  genocideOrTorture: z.boolean(),
  humanTrafficking: z.boolean(),
  childAbduction: z.boolean(),
  warCrimes: z.boolean(),
});
