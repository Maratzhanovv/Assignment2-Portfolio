const model = require("../models/profileModel");

function getAllProfiles(req, res) {
    res.json(model.getAll());
}

function getProfileById(req, res) {
    const id = Number(req.params.id);
    const profile = model.getById(id);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json(profile);
}

function createProfile(req, res) {
    const profile = model.create(req.body);

    res.status(201).json(profile);
}

function updateProfile(req, res) {
    const id = Number(req.params.id);
    const profile = model.update(id, req.body);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json(profile);
}

function deleteProfile(req, res) {
    const id = Number(req.params.id);
    const deleted = model.remove(id);

    if (!deleted) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json({ message: "Profile deleted" });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
