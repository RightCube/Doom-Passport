const subtitles = [

    {
        title: "Coyote vs. Acme",

        year: "2026",

        description:
            "Coyote.Vs..Acme.2026.1080p.WEBRip.x264.AAC5.1-[YTS.GG - YTS.BZ]",

        downloadUrl:
            "files/Coyote_vs_Acme.zip"
    },

    {
        title: "Bareuge salja",

        year: "2007",

        description:
            "	Going By The Book (2007) [1080p] [WEBRip] [5.1] [YTS.MX]",

        downloadUrl:
            "files/Bareuge_salja.zip"
    },

    {
        title: "Action Jackson",

        year: "1988",

        description:
            "Action.Jackson.1988.1080p.BluRay.x264.YIFY",

        downloadUrl:
            "files/Action_Jackson.zip"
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