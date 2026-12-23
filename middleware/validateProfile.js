function validateProfile(req, res, next) {
    const { name, email, title, biography, skills } = req.body || {};

    const fields = [name, email, title, biography];

    for (const field of fields) {
        if (typeof field !== "string" || !field.trim()) {
            return res.status(400).json({
                error: "All fields are required"
            });
        }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            error: "Invalid email"
        });
    }

    if (skills !== undefined && (
        !Array.isArray(skills) ||
        skills.some(s => typeof s !== "string" || !s.trim())
    )) {
        return res.status(400).json({
            error: "Invalid skills"
        });
    }

    next();
}

module.exports = validateProfile;
