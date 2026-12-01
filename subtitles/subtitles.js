const subtitles = [

    {
        title: "Babylon 5",

        year: "1993",

        description:
            "České titulky pro Blu-ray remaster.",

        downloadUrl:
            "#"
    },

    {
        title: "Space: Above and Beyond",

        year: "1995",

        description:
            "České titulky pro DVD verzi.",

        downloadUrl:
            "#"
    },

    {
        title: "Crusade",

        year: "1999",

        description:
            "České titulky pro remasterovanou verzi seriálu.",

        downloadUrl:
            "#"
    }

];

const container =
    document.getElementById(
        "subtitles-container"
    );

subtitles.forEach(item => {

    const card =
        document.createElement(
            "div"
        );

    card.className =
        "subtitle-card";

    card.innerHTML = `

        <div class="subtitle-title">

            ${item.title}

        </div>

        <div class="release-year">

            📅 ${item.year}

        </div>

        <div class="subtitle-description">

            ${item.description}

        </div>

        <a
            href="${item.downloadUrl}"
            class="download-link">

            📥 Stáhnout titulky

        </a>

    `;

    container.appendChild(card);

});