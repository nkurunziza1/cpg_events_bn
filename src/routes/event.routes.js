import {
  createEvent,
  getSingleEvent,
  getAllEvents,
  updateSingleEvent,
  deleteSingleEvent,
} from "../controller/event.controller.js";
import { Router } from "express";
import extractToken from "../middleware/checkUserWithToken.js";

const router = Router();

router.post("/events", extractToken, createEvent);
router.get("/events/:id", getSingleEvent);
router.get("/events", getAllEvents);
router.patch("/events/:id", extractToken, updateSingleEvent);
router.delete("/events/:id", extractToken, deleteSingleEvent);

export default router;
