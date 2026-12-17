import { ReactNode } from "react";

export type Artist = {
  name: string;
  descriptionShort: ReactNode;
  folder: string;
  location: [number, number];
  homepageLink: string;
  linkedinLink?: string;
  city: string;
};

export const artistList = [
  {
    name: "Florent Lavergne",
    descriptionShort: (
      <>
        Florent is a data visualization designer who transforms data into
        compelling visual art. He blends creativity and clarity to turn complex
        information into meaningful stories.
      </>
    ),
    folder: "florent-lavergne",
    location: [3.0795, 45.7935],
    city: "Clermont Ferrand - 🇫🇷",
    homepageLink: "https://www.behance.net/lavergneflor",
    linkedinLink: "https://www.linkedin.com/in/lavergneflor",
  },
  {
    name: "Soha Elghany",
    descriptionShort: (
      <>
        <p>
          A data visualisation designer that focuses on humanising data through
          data art.
        </p>
      </>
    ),

    folder: "soha-elghany",
    location: [0.1276, 51.5072],
    city: "London - 🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    homepageLink: "https://public.tableau.com/app/profile/soha.elghany/vizzes",
    linkedinLink: "https://www.linkedin.com/in/soha-elghany/",
  },
  {
    name: "Laura Castro",
    descriptionShort: (
      <>
        <p>
          Laura Castro bridges product and information design to create data
          stories that are not only insightful but also seamlessly woven into
          user-centered digital experiences.
        </p>
      </>
    ),
    folder: "laura-castro",
    location: [8.5417, 47.3769],
    city: "Zurich - 🇨🇭",
    homepageLink: "https://www.iamlauracastro.com",
    linkedinLink: "https://www.linkedin.com/in/lauracastrosoto/",
  },
  {
    name: "Cinzia Bongino",
    descriptionShort: (
      <>
        <p>
          Cinzia is a graphic, information, and web designer specializing in
          data visualization and UI/UX design. She also creates research-driven
          artistic projects, blending data journalism with storytelling
          techniques.
        </p>
      </>
    ),
    folder: "cinzia-bongino",
    location: [7.6869, 45.0703],
    city: "Turin - 🇮🇹",
    homepageLink: "https://www.cinziabongino.com",
    linkedinLink: "https://www.linkedin.com/in/cinzia-bongino-b8ab8a7a/",
  },

  {
    name: "Jeremy Wanner",
    descriptionShort: (
      <>
        <p>
          Jeremy is a creative data scientist specialising in transforming
          sports data into playful and artistic visualisations and
          installations.
        </p>
      </>
    ),
    folder: "jeremy-wanner",
    location: [2.3514, 48.8575],
    city: "Paris - 🇫🇷",
    homepageLink: "https://oiiwa.fr/",
    linkedinLink: "https://www.linkedin.com/in/jeremy-wanner-oiiwa/",
  },

  {
    name: "Nick Whiteley",
    descriptionShort: (
      <>
        <p>
          Nick Whiteley is a designer based in the French Alps, founder of TOTEM
          Design Company, who uses thoughtful, honest design and data
          visualization to create impactful brands and raise awareness about
          environmental and social issues.
        </p>
      </>
    ),
    folder: "nick-whiteley",
    location: [6.6432, 44.8994],
    city: "Briançon - 🇫🇷",
    homepageLink: "https://totem-digital.com",
    linkedinLink: "https://www.linkedin.com/in/nhwhiteley",
  },

  {
    name: "Marlène Dorgny",
    descriptionShort: (
      <>
        <p>
          Marlene Dorgny is a French information designer who transforms data
          into clear, meaningful, and beautifully structured stories, with a
          special passion for network mapping.
        </p>
      </>
    ),
    folder: "marlene-dorgny",
    location: [2.3514, 48.8575],
    city: "Paris - 🇫🇷",
    homepageLink: "https://www.md-graphiste.com",
    linkedinLink: "https://www.linkedin.com/in/marlenedorgny/",
  },

  {
    name: "Marta Sierra",
    descriptionShort: (
      <>
        <p>
          Marta creates handmade data visualizations that turn personal
          feelings, habits, and memories into expressive visual forms. Her work
          sits between data, emotion, and self-awareness, exploring what
          standard charts can’t capture.
        </p>
      </>
    ),
    folder: "marta-sierra",
    location: [4.9041, 52.3676],
    city: "Amsterdam - 🇳🇱",
    homepageLink: "https://martaviz.nl",
    linkedinLink:
      "https://www.linkedin.com/in/martasierragarcia/?originalSubdomain=nl",
  },

  {
    name: "Alisa Singer",
    descriptionShort: (
      <>
        <p>
          Alisa Singer is a digital artist who transforms climate data and
          social issues into vibrant, thought-provoking visual art that inspires
          awareness and reflection.
        </p>
      </>
    ),
    folder: "alisa-singer",
    location: [41.8832, 87.6324],
    city: "Chicago - 🇺🇸",
    homepageLink: "https://www.environmentalgraphiti.org/",
    linkedinLink: "https://www.linkedin.com/in/alisa-singer-7178024/",
  },

  {
    name: "Florian Melki",
    descriptionShort: (
      <>
        <p>
          Florian is a data analyst who explores human behavior through creative
          data visualization, turning complex patterns into engaging, human
          stories.
        </p>
      </>
    ),
    folder: "florian-melki",
    location: [1.5536, 47.2184],
    city: "Nantes - 🇫🇷",
    homepageLink: "https://www.behance.net/florianm1",
    linkedinLink: "https://www.linkedin.com/in/florian-m-26842718/",
  },

  {
    name: "Anne-Laure Fréant",
    descriptionShort: (
      <>
        <p>
          Anne-Laure Freant is a French artist and technical writer who explores
          how knowledge and memory are shaped, encoded, and preserved across
          time and technology.
        </p>
      </>
    ),
    folder: "anne-laure-freant",
    location: [2.1686, 41.3874],
    city: "Barcelona - 🇪🇸",
    homepageLink: "https://anne-laure-freant.gitbook.io/art-gallery",
    linkedinLink: "https://www.linkedin.com/in/annelaurefreant/",
  },
  {
    name: "Couple in Data",
    descriptionShort: (
      <>
        <p>
          Couple in Data is a creative duo working with data visualization and
          everyday objects to make political, geopolitical, and social issues
          visible beyond the screen.
        </p>
      </>
    ),
    folder: "couple-in-data",
    location: [2.3514, 48.8575],
    city: "Madrid - 🇪🇸",
    homepageLink: "https://www.instagram.com/coupleindata/",
  },
  {
    name: "Loud Numbers",
    descriptionShort: (
      <>
        <p>
          Loud Numbers is a data sonification studio that transforms data into
          sound. Blending artistic exploration with scientific rigour, the studio
          creates audio experiences where numbers become music.
        </p>
      </>
    ),
    folder: "loud-numbers",
    location: [9.0, 55.4],
    city: "Sweden 🇸🇪 & England 🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    homepageLink: "https://www.loudnumbers.net",
    linkedinLink: "https://www.linkedin.com/in/duncangeere/",
  },
  {
    name: "Zeh Fernandes",
    descriptionShort: (
      <>
        <p>
          Zeh Fernandes is a designer exploring how data and computation can
          open new understandings.
        </p>
      </>
    ),
    folder: "zeh-fernandez",
    location: [-46.6333, -23.5505], // [lng, lat] — São Paulo (TODO: confirm city)
    city: "São Paulo - 🇧🇷",
    homepageLink: "https://www.zehfernandes.com",
    linkedinLink: "https://www.linkedin.com/in/zehfernandes/",
  },
  {
    name: "Nadieh Bremer",
    descriptionShort: (
      <>
        <p>
          A data visualization designer and data artist, working under Visual
          Cinnamon, who creates bespoke, creative and vibrant visualizations of
          data.
        </p>
      </>
    ),
    folder: "nadieh-bremer",
    location: [5.6767, 52.0008], // [lng, lat] — Bennekom
    city: "Bennekom - 🇳🇱",
    homepageLink: "https://www.visualcinnamon.com",
    linkedinLink: "https://www.linkedin.com/in/nbremer/",
  },
  {
    name: "Dominic Royé",
    descriptionShort: (
      <>
        <p>
          A climate scientist who turns climate and geographic data into maps,
          posters and generative art, and advocates for data literacy as a way
          to build power and effect change.
        </p>
      </>
    ),
    folder: "dominic-roye",
    location: [-8.6833, 42.8667], // [lng, lat] — Brión (A Coruña)
    city: "Brión - 🇪🇸",
    homepageLink: "https://dominicroye.github.io",
    linkedinLink: "https://www.linkedin.com/in/dominicroye/",
  },
  {
    name: "Chloé Msset",
    descriptionShort: (
      <>
        <p>
          Marseille-based artist turning trivial or overlooked data into
          abstract pieces, where data analysis becomes a form of divination.
        </p>
      </>
    ),
    folder: "chloe-msset",
    location: [5.3698, 43.2965], // [lng, lat] — Marseille
    city: "Marseille - 🇫🇷",
    homepageLink: "https://chloe-msset.com/art",
    linkedinLink: "https://www.linkedin.com/in/chlo%C3%A9-msset-22786a47/",
  },
  {
    name: "Tiziana Alocci",
    descriptionShort: (
      <>
        <p>
          London-based data artist mapping the unseen dimensions of life, from
          city soundscapes to scents and memory, through visual and sonic
          narratives.
        </p>
      </>
    ),
    folder: "tiziana-alocci",
    location: [-0.1276, 51.5072], // [lng, lat] — London
    city: "London - 🇬🇧",
    homepageLink: "https://www.tizianaalocci.com",
    linkedinLink: "https://www.linkedin.com/in/tizianaa/",
  },
] as const satisfies readonly Artist[];

export const artistNumber = artistList.length;
