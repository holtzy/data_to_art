import { ReactNode } from "react";
import { artistList } from "./artist-list";

export type Project = {
  name: string;
  folder: string;
  link: string;
  artist: (typeof artistList)[number]["folder"]; // must be one of the artist in the artistList object!
  date: Date;
  descriptionShort: ReactNode;
};

export const projectList: Project[] = [
  ////////
  ///////
  // FLORENT LAVERGNE
  ////////
  ///////
  {
    name: "Naturality",
    folder: "naturality",
    link: "https://www.behance.net/gallery/223921953/The-Gradient-of-Naturality-France",
    artist: "florent-lavergne",
    date: new Date("2021-08-02"),
    descriptionShort: (
      <>
        <p>
          What if nature could tell us where it thrives — and where it’s fading
          away? This map reveals the hidden gradient of naturality across
          France, inviting you to explore the unseen impact of humans on
          ecosystems.
        </p>
      </>
    ),
  },
  {
    name: "Wet Feet",
    folder: "wet-feet",
    link: "https://www.behance.net/gallery/124067143/Wet-Feet-Data-Visualization",
    artist: "florent-lavergne",
    date: new Date("2025-08-06"),
    descriptionShort: (
      <>
        <p>
          A data-driven visualization of coastal flood risk today and in 2100,
          under two greenhouse gas emission scenarios.
        </p>
      </>
    ),
  },
  ////////
  ///////
  // JEREMY WANNER
  ////////
  ///////
  {
    name: "Glove Rose",
    folder: "glove-rose",
    link: "https:",
    artist: "jeremy-wanner",
    date: new Date("2023-08-06"),
    descriptionShort: (
      <>
        <p>
          The Glove Rose is a unique data art project that transforms Olympic
          boxing analytics into a blooming digital rose, visually capturing the
          dynamics and outcomes of each match.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // NICK WHITELEY
  ////////
  ///////
  {
    name: "Vanishing Points",
    folder: "vanishing-points",
    link: "https://vanishingpoints.live/#tiger",
    artist: "nick-whiteley",
    date: new Date("2025-08-06"),
    descriptionShort: (
      <>
        <p>
          A generative design project that visualizes endangered species
          populations, where each dot represents a living animal and the image
          gradually disappears as numbers decline.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // ALISA SINGER
  ////////
  ///////
  {
    name: "Environmental Graphiti",
    folder: "environmental-graphiti",
    link: "https://www.environmentalgraphiti.org/",
    artist: "alisa-singer",
    date: new Date("2025-08-06"),
    descriptionShort: (
      <>
        <p>
          Environmental Graphiti transforms ecological data into striking visual
          narratives, merging art and sustainability to spark reflection on our
          natural world.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // SOHA
  ////////
  ///////
  {
    name: "Gaza",
    folder: "gaza",
    link: "https:",
    artist: "soha-elghany",
    date: new Date("2024-09-01"),
    descriptionShort: (
      <>
        <p>
          From 6th Oct 2023 - 8th August 2024: 33,696 Palestinian people were
          killed, each dot is someone who was killed.{" "}
        </p>
      </>
    ),
  },
  {
    name: "Missing Migrants",
    folder: "missing-migrants",
    link: "https://public.tableau.com/app/profile/soha.elghany/viz/MissingMigrantsprintpt_1/Dashboard13",
    artist: "soha-elghany",
    date: new Date("2022-31-05"),
    descriptionShort: (
      <>
        <p>
          The Missing Migrants Project tracks people who died or went missing
          during migration toward international destinations. Each spiral
          represents a migration route, and each mark along it corresponds to an
          individual incident.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // LAURA CASTRO
  ////////
  ///////
  {
    name: "Fresquita Party",
    folder: "fresquita-party",
    link: "ll",
    artist: "laura-castro",
    date: new Date("2018-01-01"),
    descriptionShort: (
      <>
        <p>
          Fresquita Party is a data-driven visualization project that analyzes a
          60-song Spotify playlist to reveal patterns of gender, diversity, and
          career representation among the artists behind the music.
        </p>
      </>
    ),
  },
  {
    name: "Dos Juegos",
    folder: "dos-juegos",
    link: "http://dosjuegos.es/index.html",
    artist: "laura-castro",
    date: new Date("2019-01-01"),
    descriptionShort: (
      <>
        <p>
          Dos Juegos is an experimental project that visualizes the trajectories
          of basketball players to explore how data analysis and visualization
          can enhance team performance and decision-making in sports.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // LAURA CASTRO
  ////////
  ///////
  {
    name: "Names on the moon",
    folder: "names-on-the-moon",
    link: "https://www.behance.net/gallery/168652141/The-Names-on-the-Moon",
    artist: "cinzia-bongino",
    date: new Date("2023-02-01"),
    descriptionShort: (
      <>
        <p>
          A visualization of the lunar surface features through their assigned
          names, categorizing them by people, places, proper nouns, and
          astronaut-named sites, and presenting the data in detailed lunar
          portraits inspired by NASA’s maps.
        </p>
      </>
    ),
  },
  {
    name: "Waste Streams",
    folder: "waste-streams",
    link: "https://www.cinziabongino.com/projects/waste-streams.html",
    artist: "cinzia-bongino",
    date: new Date("2023-02-01"),
    descriptionShort: (
      <>
        <p>
          A data-driven installation that visualizes Romania’s and Europe’s
          waste management systems as interconnected conveyor belts.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // MARLENE
  ////////
  ///////
  {
    name: "Riot Grrrl",
    folder: "riot",
    link: "https://md-graphiste.com/portfolio_page/the-dataviz-riot-grrrl-project/",
    artist: "marlene-dorgny",
    date: new Date("2023-02-01"),
    descriptionShort: (
      <>
        <p>
          The dataviz Riot Grrrl project explores the feminist punk movement
          that emerged in the early 1990s in the Pacific Northwest of the United
          States.
        </p>
      </>
    ),
  },
  {
    name: "Manchester Music City",
    folder: "manchester",
    link: "https://md-graphiste.com/portfolio_page/manchester-music-city-1976-1996/",
    artist: "marlene-dorgny",
    date: new Date("2023-02-01"),
    descriptionShort: (
      <>
        <p>
          A data-driven network map revealing the web of relationships that
          shaped Manchester’s vibrant music scene from 1976 to 1996.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // MARTA SIERRA
  ////////
  ///////
  {
    name: "Inner Metrics",
    folder: "inner-metrics",
    link: "https://martaviz.nl/journal-dataviz",
    artist: "marta-sierra",
    date: new Date("2022-01-01"),
    descriptionShort: (
      <>
        <p>
          A fun and creative challenge for experimenting with data visualization
          techniques using personal data.
        </p>
      </>
    ),
  },

  ////////
  ///////
  //FLORIAN MELKI
  ////////
  ///////
  {
    name: "Le temps qui nous manque",
    folder: "missing-time",
    link: "https://www.behance.net/gallery/234144353/50-nuances-de-dataviz",
    artist: "florian-melki",
    date: new Date("2025-08-09"),
    descriptionShort: (
      <>
        <p>
          An exploration of the author own life data, where he visualized his
          sleep, work, and daily rhythms in dozens of creative, experimental
          ways to reveal hidden patterns.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // ANNE LAURE FREANT
  ////////
  ///////
  {
    name: "Flood necklace",
    folder: "flood-necklace",
    link: "https://datartefacts.hypotheses.org/",
    artist: "anne-laure-freant",
    date: new Date("2025-08-09"),
    descriptionShort: (
      <>
        <p>
          A ceramic datasculpture made from Loire Valley clay, where each sphere
          represents a recorded flood of the Loire River in Orléans between 1800
          and 2003.
        </p>
      </>
    ),
  },
  {
    name: "The Life of a River",
    folder: "life-of-a-river",
    link: "https://datartefacts.hypotheses.org/",
    artist: "anne-laure-freant",
    date: new Date("2025-08-09"),
    descriptionShort: (
      <>
        <p>
          A wooden datasculpture representing monthly water height data of the
          Loire River in Orléans from 2000 to 2022, each disc symbolizing a year
          in the river’s changing flow.
        </p>
      </>
    ),
  },

  ////////
  ///////
  // COUPLE IN DATA
  ////////
  ///////
  {
    name: "Human Rights Fans",
    folder: "human-rights-fans",
    link: "https://www.instagram.com/coupleindata/",
    artist: "couple-in-data",
    date: new Date("2022-01-01"),
    descriptionShort: (
      <>
        <p>
          A scarf visualizing the thousands of migrant workers who died building
          stadiums for the Qatar World Cup, turning data into a wearable symbol
          that reminds us who we should truly support: human rights.
        </p>
      </>
    ),
  },
  {
    name: "Parity Under Construction",
    folder: "parity-under-construction",
    link: "https://www.instagram.com/coupleindata/",
    artist: "couple-in-data",
    date: new Date("2024-01-01"),
    descriptionShort: (
      <>
        <p>
          A redesigned advertising trophy with 28% of its form removed to
          reflect the gap separating women from equality in creative direction,
          turning an award into a critique and a call to action.
        </p>
      </>
    ),
  },
  {
    name: "Loving Routine",
    folder: "loving-routine",
    link: "https://www.instagram.com/coupleindata/",
    artist: "couple-in-data",
    date: new Date("2020-01-01"),
    descriptionShort: (
      <>
        <p>
          Everyday couple life during Covid-19 reimagined through tangible data
          visualizations, turning private routines into physical charts and
          objects that question the paradox of intimacy and data privacy.
        </p>
      </>
    ),
  },
  ////////
  ///////
  // LOUD NUMBERS
  ////////
  ///////
  {
    name: "Scorched Earth",
    folder: "scorched-earth",
    link: "https://www.loudnumbers.net/scorched-earth",
    artist: "loud-numbers",
    date: new Date("2024-01-01"),
    descriptionShort: (
      <>
        <p>
          An audiovisual artwork based on daily fire counts from the Swedish
          county of Skåne during the extreme summer of 2018, blending data
          sonification with audio-reactive visuals.
        </p>
      </>
    ),
  },
  {
    name: "The Carrington Event",
    folder: "the-carrington-event",
    link: "https://www.loudnumbers.net/carringtonevent",
    artist: "loud-numbers",
    date: new Date("2024-01-01"),
    descriptionShort: (
      <>
        <p>
          A collaboration telling the story of the largest solar storm in
          recorded history, transforming archival data from 1859 into audiovisual
          experiences designed to be played live and exhibited in gallery spaces.
        </p>
      </>
    ),
  },
  {
    name: "On Standby",
    folder: "on-standby",
    link: "https://www.loudnumbers.net",
    artist: "loud-numbers",
    date: new Date("2024-01-01"),
    descriptionShort: (
      <>
        <p>
          A 10-hour sound art piece based on energy data collected overnight
          from volunteers in Malmö, Sweden — a meditative symphony of the unseen
          energy that hums in our homes every night.
        </p>
      </>
    ),
  },

  {
    name: "Cuts of Corruption",
    folder: "cuts-of-corruption",
    link: "https://www.instagram.com/coupleindata/",
    artist: "couple-in-data",
    date: new Date("2022-01-01"),
    descriptionShort: (
      <>
        <p>
          A data visualization project by Couple in Data exploring corruption
          through physical objects and tangible data.
        </p>
      </>
    ),
  },
  ////////
  ///////
  // ZEH FERNANDES
  ////////
  ///////
  {
    name: "GenCup",
    folder: "gencup",
    link: "https://www.gencup.art/",
    artist: "zeh-fernandez",
    date: new Date("2022-12-18"),
    descriptionShort: (
      <>
        <p>
          GenCup — a contraction of <i>generative</i> and <i>World Cup</i> — is
          a data-driven art project that turns football matches into textured
          visual compositions, one poster per game.
        </p>
      </>
    ),
  },
  ////////
  ///////
  // NADIEH BREMER
  ////////
  ///////
  {
    name: "Searching for Birds",
    folder: "searching-for-birds",
    link: "https://searchingforbirds.visualcinnamon.com",
    artist: "nadieh-bremer",
    date: new Date("2026-02-01"),
    descriptionShort: (
      <>
        <p>
          An interactive story about the birds that capture our curiosity, told
          through data, visuals and illustrations.
        </p>
      </>
    ),
  },
  {
    name: "Gold Record",
    folder: "gold-record",
    link: "https://www.visualcinnamon.com/portfolio/sony-music-data-art",
    artist: "nadieh-bremer",
    date: new Date("2020-06-01"),
    descriptionShort: (
      <>
        <p>
          A data-art system that re-imagines music&apos;s &ldquo;Gold
          Record&rdquo; poster, using data from the song itself and from its
          life on Spotify and YouTube.
        </p>
      </>
    ),
  },
  {
    name: "Elemental Flows",
    folder: "elemental-flows",
    link: "https://www.visualcinnamon.com/art/elemental-flows",
    artist: "nadieh-bremer",
    date: new Date("2021-01-01"),
    descriptionShort: (
      <>
        <p>
          A data art collection of 4 + 1 pieces revealing data about the
          elements we humans need to live: Earth, Water, Air, Sun and Digital.
        </p>
      </>
    ),
  },
  ////////
  ///////
  // DOMINIC ROYÉ
  ////////
  ///////
  {
    name: "The Shapes of Rivers",
    folder: "shapes-of-rivers",
    link: "https://dominicroye.github.io/shapes-of-rivers/",
    artist: "dominic-roye",
    date: new Date("2026-01-01"),
    descriptionShort: (
      <>
        <p>
          The world&apos;s rivers redrawn from source to mouth, together forming
          a single glowing drop: an interactive page and a poster.
        </p>
      </>
    ),
  },
  {
    name: "Cities by Building Age",
    folder: "cities-building-age",
    link: "https://dominicroye.github.io/blog/visualize-urban-growth/",
    artist: "dominic-roye",
    date: new Date("2021-01-01"),
    descriptionShort: (
      <>
        <p>
          Circular maps of cities where every building is coloured by its year
          of construction, from before 1890 to after 1999.
        </p>
      </>
    ),
  },
  ////////
  ///////
  // CHLOÉ MSSET
  ////////
  ///////
  {
    name: "Eurovision",
    folder: "eurovision",
    link: "https://chloe-msset.com/eurovision",
    artist: "chloe-msset",
    date: new Date("2024-01-01"),
    descriptionShort: (
      <>
        <p>
          Decades of Eurovision votes and European migration turned into
          abstract patterns. Is it really just neighbours voting for
          neighbours?
        </p>
      </>
    ),
  },
  {
    name: "Mires",
    folder: "mires",
    link: "https://chloe-msset.com/primetime-tv",
    artist: "chloe-msset",
    date: new Date("2017-01-01"),
    descriptionShort: (
      <>
        <p>
          A season of French public TV primetime, month by month, revealing how
          little room was left for politics before the 2017 election.
        </p>
      </>
    ),
  },
  ////////
  ///////
  // TIZIANA ALOCCI
  ////////
  ///////
  {
    name: "Nature in C Major",
    folder: "nature-in-c-major",
    link: "https://www.tizianaalocci.com/home/gucci-nature-in-c-major",
    artist: "tiziana-alocci",
    date: new Date("2025-04-01"),
    descriptionShort: (
      <>
        <p>
          Ten bamboo species and the sound of their bending, drawn in white ink
          on black paper for Gucci&apos;s Bamboo Encounters at Milan Design
          Week.
        </p>
      </>
    ),
  },
  {
    name: "Frequencies of Belonging",
    folder: "frequencies-of-belonging",
    link: "https://www.tizianaalocci.com/home/frequencies-of-belonging",
    artist: "tiziana-alocci",
    date: new Date("2025-04-11"),
    descriptionShort: (
      <>
        <p>
          Over 100 voices answering &ldquo;What does home mean to you?&rdquo;,
          turned into a generative audiovisual installation on top of
          Genoa&apos;s tallest tower.
        </p>
      </>
    ),
  },
];
