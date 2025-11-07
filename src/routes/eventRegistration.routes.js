import { Router } from "express";
import {
  registerForEvent,
  getEventRegistrations,
  getAllRegistrations,
  deleteRegistration,
} from "../controller/eventRegistration.controller.js";
import extractToken from "../middleware/checkUserWithToken.js";

const router = Router();

router.post("/event-registrations", registerForEvent);
router.get("/event-registrations/event/:eventId", getEventRegistrations);
router.get("/event-registrations", extractToken, getAllRegistrations);
router.delete("/event-registrations/:id", extractToken, deleteRegistration);

export default router;
