const Event = require("../models/eventModel");
const Registration = require("../models/registrationModel");
const asyncHandler = require("express-async-handler");

const createEvent = asyncHandler(async (req, res) => {
  // Check if all field are filled
  const { title, date, location } = req.body;
  if (!title || !date || !location) {
    res.status(400);
    throw new Error("Please Fill All Details");
  }

  // Check if Event already Exists
  const existingEvent = await Event.findOne({
    title,
    date: new Date(date),
    location,
  });

  if (existingEvent) {
    res.status(400);
    throw new Error("Event already exists with same title, date and location");
  }

  // Save Event
  const event = await Event.create({
    title,
    date,
    location,
  });

  if (event) {
    res.status(201).json(event);
  } else {
    res.status(500);
    throw new Error("Event Cannot be Created");
  }
});

const getEvents = asyncHandler(async (req, res) => {
  try {
    const { date, location } = req.query;
    let filter = {};
    if (date) filter.date = new Date(date);
    if (location) filter.location = location;

    const events = await Event.find(filter);

    // If no events found
    if (events.length === 0) {
      res.status(404);
      throw new Error("No events found");
    }

    res.json(events);
  } catch (error) {
    res.status(500);
    throw new Error("Event Not Found");
  }
});

const registerUser = asyncHandler(async (req, res) => {
  // check if all fields are filled
  const { name, email } = req.body;
  const { id } = req.params;

  if (!name || !email) {
    res.status(400);
    throw new Error("Please Fill All Details");
  }

  // Ensure event exists
  const eventExist = await Event.findById(id);
  if (!eventExist) {
    res.status(404);
    throw new Error("Event not found");
  }

  // Check if already registered
  const alreadyRegistered = await Registration.findOne({ event: id, email });
  if (alreadyRegistered) {
    res.status(400);
    throw new Error("User already registered for this event");
  }

  // Save User
  const registration = await Registration.create({
    event: id,
    name,
    email,
  });

  if (registration) {
    res.status(201).json( registration );
  } else {
    res.status(500);
    throw new Error("Registration Cannot be Created");
  }
});

const getRegistrations = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const registrations = await Registration.find({ event: id });

  if (!registrations || registrations.length === 0) {
    res.status(404);
    throw new Error("No Registrations Found For This Event!");
  }
  res.status(200).json(registrations);
});

module.exports = {
  createEvent,
  getEvents,
  registerUser,
  getRegistrations,
};
