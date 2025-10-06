import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertNewsletterSchema, insertContactSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // prefix all routes with /api
  
  // Newsletter subscription route
  app.post('/api/newsletter', async (req: Request, res: Response) => {
    try {
      // Validate request body
      const validation = insertNewsletterSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ message: 'Invalid newsletter data', errors: validation.error.format() });
      }
      
      // Check if email already exists in local storage
      const existingSubscriber = await storage.getNewsletterByEmail(req.body.email);
      if (existingSubscriber) {
        return res.status(409).json({ message: 'Email already subscribed' });
      }
      
      // Subscribe to MailerLite
      try {
        const mailerLiteApiKey = process.env.MAILERLITE_API_KEY;
        if (mailerLiteApiKey) {
          const mailerLiteResponse = await fetch('https://connect.mailerlite.com/api/subscribers', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${mailerLiteApiKey}`,
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              email: req.body.email,
              fields: {
                name: req.body.name || '',
                pets: req.body.pets || ''
              }
            })
          });
          
          if (!mailerLiteResponse.ok) {
            console.error('MailerLite API error:', await mailerLiteResponse.text());
          }
        }
      } catch (mailerLiteError) {
        console.error('MailerLite subscription error:', mailerLiteError);
      }
      
      // Create new subscriber in local storage
      const newSubscriber = await storage.subscribeToNewsletter({
        email: req.body.email,
        name: req.body.name || null,
        pets: req.body.pets || null
      });
      
      return res.status(201).json({ 
        message: 'Successfully subscribed to the newsletter',
        subscriber: newSubscriber
      });
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      return res.status(500).json({ message: 'Server error' });
    }
  });
  
  // Contact form submission route
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      // Validate request body
      const validation = insertContactSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ message: 'Invalid contact data', errors: validation.error.format() });
      }
      
      // Create new contact message
      const newContact = await storage.createContact({
        name: req.body.name,
        email: req.body.email,
        subject: req.body.subject,
        message: req.body.message
      });
      
      return res.status(201).json({ 
        message: 'Contact message received',
        contact: newContact
      });
    } catch (error) {
      console.error('Contact form error:', error);
      return res.status(500).json({ message: 'Server error' });
    }
  });
  
  // Get all subscribers route (for admin purposes)
  app.get('/api/newsletter/subscribers', async (_req: Request, res: Response) => {
    try {
      const subscribers = await storage.getAllSubscribers();
      return res.status(200).json({ subscribers });
    } catch (error) {
      console.error('Get subscribers error:', error);
      return res.status(500).json({ message: 'Server error' });
    }
  });
  
  // Get all contact messages route (for admin purposes)
  app.get('/api/contact/messages', async (_req: Request, res: Response) => {
    try {
      const messages = await storage.getAllContacts();
      return res.status(200).json({ messages });
    } catch (error) {
      console.error('Get contact messages error:', error);
      return res.status(500).json({ message: 'Server error' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
