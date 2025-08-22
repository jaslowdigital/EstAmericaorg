import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  passportInfoSchema, 
  personalInfoSchema, 
  contactInfoSchema,
  employmentInfoSchema,
  travelInfoSchema,
  eligibilityQuestionsSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create new ESTA application
  app.post("/api/applications", async (req, res) => {
    try {
      const application = await storage.createApplication({
        status: "draft",
        familyName: "",
        givenName: "",
        passportNumber: "",
        passportIssuingCountry: "",
        passportIssueDate: "",
        passportExpirationDate: "",
        sex: "M",
        dateOfBirth: "",
        cityOfBirth: "",
        countryOfBirth: "",
        countryOfCitizenship: "",
        nationalId: null,
        hasOtherCitizenshipNow: false,
        hasOtherCitizenshipEver: false,
        otherCitizenshipDetails: null,
        email: "",
        phoneNumber: null,
        homeAddress: null,
        employment: null,
        usAddress: null,
        usPointOfContact: null,
        carrierInfo: null,
        eligibilityAnswers: null,
      });

      res.json(application);
    } catch (error) {
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  // Get application by ID
  app.get("/api/applications/:id", async (req, res) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      res.json(application);
    } catch (error) {
      res.status(500).json({ message: "Failed to get application" });
    }
  });

  // Get application by application number
  app.get("/api/applications/number/:applicationNumber", async (req, res) => {
    try {
      const application = await storage.getApplicationByNumber(req.params.applicationNumber);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      res.json(application);
    } catch (error) {
      res.status(500).json({ message: "Failed to get application" });
    }
  });

  // Update passport information
  app.patch("/api/applications/:id/passport", async (req, res) => {
    try {
      const validatedData = passportInfoSchema.parse(req.body);
      const application = await storage.updateApplication(req.params.id, validatedData);
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // Update personal information
  app.patch("/api/applications/:id/personal", async (req, res) => {
    try {
      const validatedData = personalInfoSchema.parse(req.body);
      const application = await storage.updateApplication(req.params.id, validatedData);
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // Update contact information
  app.patch("/api/applications/:id/contact", async (req, res) => {
    try {
      const validatedData = contactInfoSchema.parse(req.body);
      const { emailConfirm, ...contactData } = validatedData;
      
      const application = await storage.updateApplication(req.params.id, {
        ...contactData,
        homeAddress: contactData.homeAddress,
      });
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // Update employment information
  app.patch("/api/applications/:id/employment", async (req, res) => {
    try {
      const validatedData = employmentInfoSchema.parse(req.body);
      const application = await storage.updateApplication(req.params.id, {
        employment: validatedData,
      });
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // Update travel information
  app.patch("/api/applications/:id/travel", async (req, res) => {
    try {
      const validatedData = travelInfoSchema.parse(req.body);
      const application = await storage.updateApplication(req.params.id, validatedData);
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // Update eligibility questions
  app.patch("/api/applications/:id/eligibility", async (req, res) => {
    try {
      const validatedData = eligibilityQuestionsSchema.parse(req.body);
      const application = await storage.updateApplication(req.params.id, {
        eligibilityAnswers: validatedData,
      });
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // Submit application
  app.post("/api/applications/:id/submit", async (req, res) => {
    try {
      const application = await storage.updateApplication(req.params.id, {
        status: "submitted",
        submittedAt: new Date().toISOString(),
      });
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      res.status(500).json({ message: "Failed to submit application" });
    }
  });

  // Send email verification (mock implementation)
  app.post("/api/applications/:id/verify-email", async (req, res) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }

      // In a real implementation, this would send an email
      console.log(`Sending verification email to ${application.email} for application ${application.applicationNumber}`);
      
      res.json({ message: "Verification email sent" });
    } catch (error) {
      res.status(500).json({ message: "Failed to send verification email" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
