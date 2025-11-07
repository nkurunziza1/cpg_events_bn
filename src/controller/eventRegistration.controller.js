import EventRegistration from "../models/EventRegistration.js";
import Event from "../models/Event.js";
import User from "../models/users.js";

export const registerForEvent = async (req, res) => {
  try {
    const { eventId, firstName, lastName, email, phone, address, additionalInfo } = req.body;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found!" });
    }

    // Check if already registered
    const existingRegistration = await EventRegistration.findOne({ eventId, email });
    if (existingRegistration) {
      return res.status(400).json({ message: "You have already registered for this event" });
    }

    // Check if event has reached max participants
    if (event.maxParticipants) {
      const registrationCount = await EventRegistration.countDocuments({ eventId });
      if (registrationCount >= event.maxParticipants) {
        return res.status(400).json({ message: "Event is full. Maximum participants reached." });
      }
    }

    const registration = await EventRegistration.create({
      eventId,
      firstName,
      lastName,
      email,
      phone,
      address,
      additionalInfo
    });
    await registration.save();

    res.status(201).json({
      registration,
      message: "Successfully registered for the event!",
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getEventRegistrations = async (req, res) => {
  try {
    const { eventId } = req.params;
    const registrations = await EventRegistration.find({ eventId }).populate('eventId');
    return res.status(200).json(registrations);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllRegistrations = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (user.role !== "superAdmin") {
      return res.status(401).json({ message: "only superAdmin can view all registrations" });
    }
    const registrations = await EventRegistration.find({}).populate('eventId');
    return res.status(200).json(registrations);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (user.role !== "superAdmin") {
      return res.status(401).json({ message: "only superAdmin can delete a registration" });
    }
    const registrationToDelete = await EventRegistration.findByIdAndDelete({ _id: id });
    if (!registrationToDelete) {
      return res.status(200).json({
        message: "Registration has already been deleted",
      });
    }
    return res
      .status(200)
      .json({ message: "registration deleted successfully!" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
