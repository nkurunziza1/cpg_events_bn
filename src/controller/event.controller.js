import Event from "../models/Event.js";
import User from "../models/users.js";
import { sendBlogEmail } from "../services/nodeMailer.service.js";
import NewsLetter from "../models/NewsLetter.js";
import { htmlTemplate } from "../utils/emailTemplate.js";

export const createEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (user.role !== "superAdmin") {
      return res.status(401).json({ message: "only superAdmin can create an Event" });
    }

    const { title, description, eventCategory, language, status, startingDate, endingDate, location, maxParticipants } = req.body;

    // Validate that starting date is not in the past
    if (startingDate) {
      const startDate = new Date(startingDate);
      const now = new Date();
      if (startDate < now) {
        return res.status(400).json({ message: "Starting date cannot be in the past." });
      }
    }

    // Validate that ending date is after starting date
    if (startingDate && endingDate) {
      if (new Date(endingDate) <= new Date(startingDate)) {
        return res.status(400).json({ message: "Ending date must be after starting date." });
      }
    }

    const event = await Event.create({ 
      title, 
      description, 
      eventCategory, 
      language, 
      status, 
      startingDate, 
      endingDate, 
      location, 
      maxParticipants 
    });
    await event.save();

    // Send email to newsletter subscribers
    const userSubscribedEmails = await NewsLetter.find({}, 'email');
    const userEmails = userSubscribedEmails.map(user => user.email);
    
    if (userEmails && userEmails.length > 0) {
      // Construct the event URL - using environment variable or default
      const frontendUrl = process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:3000';
      const eventUrl = `${frontendUrl}/events/${event._id}`;
      const eventEmail = htmlTemplate(event.title, event.description, '', eventUrl);
      await sendBlogEmail(eventEmail, userEmails, "New Event from CPG");
    }

    res.status(201).json({
      event,
      message: "Event created successfully!",
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getSingleEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById({ _id: id });
    if (!event) {
      return res.json({ message: "No Event found!" });
    }
    return res.status(200).json({ message: event });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllEvents = async (req, res) => {
  try {
    const allEvents = await Event.find({}).sort({ startingDate: 1 });
    return res.status(200).json(allEvents);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateSingleEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (user.role !== "superAdmin") {
      return res.status(401).json({ message: "only superAdmin can update an Event" });
    }
    const eventToUpdate = await Event.findById({ _id: id });
    if (!eventToUpdate) {
      return res.status(404).json({ message: "Event not found!" });
    }

    // Validate starting date if provided
    const newStartingDate = req.body.startingDate || eventToUpdate.startingDate;
    if (newStartingDate) {
      const startDate = new Date(newStartingDate);
      const now = new Date();
      if (startDate < now) {
        return res.status(400).json({ message: "Starting date cannot be in the past." });
      }
    }

    // Validate that ending date is after starting date if both are provided
    const newEndingDate = req.body.endingDate || eventToUpdate.endingDate;
    if (newStartingDate && newEndingDate) {
      if (new Date(newEndingDate) <= new Date(newStartingDate)) {
        return res.status(400).json({ message: "Ending date must be after starting date." });
      }
    }

    const eventUpdate = await Event.findByIdAndUpdate(
      id,
      {
        $set: {
          title: req.body.title || eventToUpdate.title,
          description: req.body.description || eventToUpdate.description,
          eventCategory: req.body.eventCategory || eventToUpdate.eventCategory,
          language: req.body.language || eventToUpdate.language,
          status: req.body.status || eventToUpdate.status,
          startingDate: req.body.startingDate || eventToUpdate.startingDate,
          endingDate: req.body.endingDate || eventToUpdate.endingDate,
          location: req.body.location || eventToUpdate.location,
          maxParticipants: req.body.maxParticipants !== undefined ? req.body.maxParticipants : eventToUpdate.maxParticipants,
        },
      },
      { new: true }
    );
    return res
      .status(200)
      .json({ eventUpdate, message: "updated successfully!" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteSingleEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (user.role !== "superAdmin") {
      return res.status(401).json({ message: "only superAdmin can delete an Event" });
    }
    const eventToDelete = await Event.findByIdAndDelete({ _id: id });
    if (!eventToDelete) {
      return res.status(200).json({
        message: "Event has already been deleted",
      });
    }
    return res
      .status(200)
      .json({ message: "event deleted successfully!" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
