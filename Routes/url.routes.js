import express from "express";
import {deleteShortUrl, editShortUrl, createShortUrl, getAllUrl, getDetailsOf} from "../Controllers/url.controller.js";

const router = express.Router();

router.post("/", createShortUrl);
router.delete("/:shortcode", deleteShortUrl);
router.patch("/:shortcode", editShortUrl);
router.get("/", getAllUrl);
router.get("/:shortcode", getDetailsOf);


router.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});
export default router;
