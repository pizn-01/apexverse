import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

async function sendEmailNotification(submission: any) {
  // Email notification logic
  // In production, this would use a service like SendGrid, AWS SES, or Nodemailer
  // For now, we'll log the notification details
  console.log("📧 New Contact Form Submission:");
  console.log(`Name: ${submission.name}`);
  console.log(`Email: ${submission.email}`);
  console.log(`Subject: ${submission.subject || "No subject"}`);
  console.log(`Message: ${submission.message}`);
  console.log("---");
  
  // In production, you would:
  // 1. Configure email service (e.g., nodemailer with SMTP)
  // 2. Send email to contact@apexverse.com
  // 3. Optionally send confirmation email to the submitter
  
  // Example production code:
  // await emailService.send({
  //   to: "contact@apexverse.com",
  //   subject: `New Contact Form: ${submission.subject || "No subject"}`,
  //   html: `<h2>New Contact Form Submission</h2>
  //          <p><strong>From:</strong> ${submission.name} (${submission.email})</p>
  //          <p><strong>Message:</strong></p>
  //          <p>${submission.message}</p>`
  // });
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validationResult = insertContactSubmissionSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const validationError = fromError(validationResult.error);
        return res.status(400).json({ 
          error: validationError.toString() 
        });
      }

      const submission = await storage.createContactSubmission(validationResult.data);
      
      // Send email notification asynchronously (don't block response)
      sendEmailNotification(submission).catch(err => {
        console.error("Failed to send email notification:", err);
        // Don't fail the request if email fails
      });
      
      return res.status(201).json(submission);
    } catch (error) {
      console.error("Error creating contact submission:", error);
      return res.status(500).json({ 
        error: "Failed to submit contact form. Please try again." 
      });
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      return res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      return res.status(500).json({ 
        error: "Failed to fetch submissions" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
