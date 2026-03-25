const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// Create
router.post("/", async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.send(contact);
});

// Read
router.get("/", async (req, res) => {
  const contacts = await Contact.find();
  res.send(contacts);
});

// Delete
router.delete("/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;