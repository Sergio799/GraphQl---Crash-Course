const games = [
    {
        id: "1",
        title: "The Legend of Zelda: Breath of the Wild",
        platform: ["Nintendo Switch", "Wii U"],
        year: 2017,
    },
    {
        id: "2",
        title: "God of War",
        platform: ["PlayStation 4", "PlayStation 5"],
        year: 2018,
    },
    {
        id: "3",
        title: "Elden Ring",
        platform: ["PlayStation 5", "Xbox Series X", "PC"],
        year: 2022,
    },
    {
        id: "4",
        title: "Halo Infinite",
        platform: ["Xbox Series X", "PC"],
        year: 2021,
    },
    {
        id: "5",
        title: "Minecraft",
        platform: ["PC", "PlayStation", "Xbox", "Mobile"],
        year: 2011,
    },
    {
        id: "6",
        title: "Final Fantasy XVI",
        platform: ["PlayStation 5"],
        year: 2023,
    },
];

let reviews = [
    { id: "101", gameId: "1", content: "A groundbreaking open-world adventure." },
    { id: "102", gameId: "2", content: "Amazing story and combat system." },
    { id: "103", gameId: "3", content: "Dark fantasy masterpiece with depth." },
    { id: "104", gameId: "4", content: "Solid shooter with great multiplayer." },
    { id: "105", gameId: "5", content: "Endless creativity and exploration!" },
    { id: "106", gameId: "6", content: "Epic storytelling and visuals." },
    { id: "107", gameId: "1", content: "Best Zelda game ever made." },
    { id: "108", gameId: "2", content: "Father-son relationship done perfectly." },
    { id: "109", gameId: "3", content: "Tough but rewarding gameplay." },
];

let authors = [
    {
        id: "201",
        firstName: "Alice",
        lastName: "Johnson",
        reviews: [reviews[0], reviews[7]], // Zelda + God of War
    },
    {
        id: "202",
        firstName: "Bob",
        lastName: "Smith",
        reviews: [reviews[1]], // God of War
    },
    {
        id: "203",
        firstName: "Charlie",
        lastName: "Brown",
        reviews: [reviews[2], reviews[8]], // Elden Ring
    },
    {
        id: "204",
        firstName: "Dana",
        lastName: "Williams",
        reviews: [reviews[3], reviews[4]], // Halo + Minecraft
    },
    {
        id: "205",
        firstName: "Ethan",
        lastName: "Miller",
        reviews: [reviews[5], reviews[6]], // Final Fantasy + Zelda
    },
];

const db = { games, reviews, authors };

export default db;
