const categories = {

    sonic: [

        "Sonic the Hedgehog",
        "Sonic the Hedgehog 2",
        "Sonic 3D Blast",
        "Sonic Spinball",
        "Sonic 3 & Knuckles"

    ],

    beatemup: [

        "Altered Beast",
        "Alien Storm",
        "Golden Axe",
        "Golden Axe II",
        "Golden Axe III",
        "Streets of Rage",
        "Streets of Rage 2",
        "Streets of Rage 3"

    ],

    rpg: [

        "Beyond Oasis",
        "Landstalker",
        "Light Crusader",
        "Phantasy Star II",
        "Phantasy Star III",
        "Phantasy Star IV",
        "Shining Force",
        "Shining Force II",
        "Shining in the Darkness",
        "Sword of Vermilion"

    ],

    shinobi: [

        "The Revenge of Shinobi",
        "Shadow Dancer",
        "Shinobi III: Return of the Ninja Master"

    ],

    action: [

        "Alien Soldier",
        "Bio-Hazard Battle",
        "Comix Zone",
        "Crack Down",
        "Decap Attack",
        "Dynamite Headdy",
        "ESWAT: City Under Siege",
        "Gain Ground",
        "Galaxy Force II",
        "Gunstar Heroes",
        "Kid Chameleon",
        "Ristar",
        "Space Harrier II",
        "Super Thunder Blade",
        "Vectorman",
        "Vectorman 2",
        "Virtua Fighter 2"

    ],

    strategy: [

        "Columns",
        "Columns III: Revenge of Columns",
        "Dr. Robotnik's Mean Bean Machine",
        "Fatal Labyrinth"

    ],

    toejam: [

        "ToeJam & Earl",
        "ToeJam & Earl in Panic on Funkotron"

    ],

    classics: [

        "Alex Kidd in the Enchanted Castle",
        "Bonanza Bros.",
        "Flicky",
        "Wonder Boy in Monster World"

    ]

};

function populateCategory(
    containerId,
    games
) {

    const container =
        document.getElementById(
            containerId
        );

    games.forEach(game => {

        const card =
            document.createElement(
                "div"
            );

        card.className =
            "game-card";

        card.innerHTML = `

            <div class="game-title">

                ${game}

            </div>

        `;

        container.appendChild(
            card
        );

    });

}

populateCategory(
    "sonic-games",
    categories.sonic
);

populateCategory(
    "beatemup-games",
    categories.beatemup
);

populateCategory(
    "rpg-games",
    categories.rpg
);

populateCategory(
    "shinobi-games",
    categories.shinobi
);

populateCategory(
    "action-games",
    categories.action
);

populateCategory(
    "strategy-games",
    categories.strategy
);

populateCategory(
    "toejam-games",
    categories.toejam
);

populateCategory(
    "classic-games",
    categories.classics
);