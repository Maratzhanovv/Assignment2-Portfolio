let profiles = [
    {
        id: 1,
        name: "Magzhan Assankhan",
        email: "magzhan@example.com",
        title: "Backend Developer",
        biography: "I am a student at AITU",
        skills: ["Go", "JavaScript"]
    },
    {
        id: 2,
        name: "Dias",
        email: "dias@example.com",
        title: "Frontend Developer",
        biography: "I like web development",
        skills: ["HTML", "CSS"]
    }
];

let nextId = 3;

function getAll() {
    return profiles;
}

function getById(id) {
    return profiles.find(p => p.id === id);
}

function create(data) {
    const profile = {
        id: nextId++,
        name: data.name,
        email: data.email,
        title: data.title,
        biography: data.biography,
        skills: data.skills || []
    };

    profiles.push(profile);
    return profile;
}

function update(id, data) {
    const profile = getById(id);

    if (!profile) {
        return null;
    }

    profile.name = data.name;
    profile.email = data.email;
    profile.title = data.title;
    profile.biography = data.biography;
    profile.skills = data.skills || [];

    return profile;
}

function remove(id) {
    const index = profiles.findIndex(p => p.id === id);

    if (index === -1) {
        return false;
    }

    profiles.splice(index, 1);
    return true;
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
