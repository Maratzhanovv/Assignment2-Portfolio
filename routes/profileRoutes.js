const express = require("express");
const router = express.Router();

const controller = require("../controllers/profileController");
const validate = require("../middleware/validateProfile");

router.get("/", controller.getAllProfiles);

router.get("/:id", controller.getProfileById);

router.post("/", validate, controller.createProfile);

router.put("/:id", validate, controller.updateProfile);

router.delete("/:id", controller.deleteProfile);

module.exports = router;
