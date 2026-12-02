const games = [

    {
        title: "Bedlam",

        releaseDate: "1996",

        description:
            "Taktická sci-fi strategie zasazená do futuristického konfliktu mezi několika frakcemi.",

        archiveUrl:
            "https://archive.org/",

        screenshots: [

            "images/bedlam1.jpg",
            "images/bedlam2.jpg",
            "images/bedlam3.jpg"

        ]
    },

    {
        title: "Gender Wars",

        releaseDate: "1996",

        description:
            "Taktická akce, ve které proti sobě soupeří mužská a ženská frakce v dystopické budoucnosti.",

        archiveUrl:
            "https://archive.org/",

        screenshots: [

            "images/genderwars1.jpg",
            "images/genderwars2.jpg",
            "images/genderwars3.jpg"

        ]
    },

    {
        title: "Sandwarriors",

        releaseDate: "1997",

        description:
            "Futuristická letecká akce kombinující egyptské motivy s pokročilou technologií.",

        archiveUrl:
            "https://archive.org/",

        screenshots: [

            "images/sandwarriors1.jpg",
            "images/sandwarriors2.jpg",
            "images/sandwarriors3.jpg"

        ]
    },

    {
        title: "SEGA Mega Drive Classics",

        releaseDate: "1988–1997",

        description:
            "Kolekce klasických her pro SEGA Mega Drive a jejich historie.",

        archiveUrl:
            "https://archive.org/",

        screenshots: [

            "images/sega1.jpg",
            "images/sega2.jpg",
            "images/sega3.jpg"

        ]
    }

];

const container =
    document.getElementById(
        "games-container"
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

            ${game.title}

        </div>

        <div class="release-date">

            📅 ${game.releaseDate}

        </div>

        <div class="game-description">

            ${game.description}

        </div>

        <div class="screenshots">

            ${game.screenshots
                .map(
                    image => `
                    <img
                        class="screenshot"
                        src="${image}">
                    `
                )
                .join("")}

        </div>

        <a
            class="archive-link"
            href="${game.archiveUrl}"
            target="_blank">

            📦 Archive.org

        </a>

    `;

    container.appendChild(card);

});

const modal =
    document.getElementById(
        "imageModal"
    );

const modalImage =
    document.getElementById(
        "modalImage"
    );

document.addEventListener(
    "click",
    event => {

        if (
            event.target.classList.contains(
                "screenshot"
            )
        ) {

            modal.style.display =
                "block";

            modalImage.src =
                event.target.src;

        }

    }
);

document
    .getElementById(
        "closeModal"
    )
    .addEventListener(
        "click",
        () => {

            modal.style.display =
                "none";

        }
    );

modal.addEventListener(
    "click",
    e => {

        if (
            e.target === modal
        ) {

            modal.style.display =
                "none";

        }

    }
);