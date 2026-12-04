import { artistList } from "@/lib/artist-list";
import ArtistHero from "@/components/ArtistHero";
import { Spacing } from "@/components/Spacing";
import { Contact } from "@/components/Contact";
import { ArtistGallerySection } from "@/components/ArtistGallerySection";
import { getArtistImages } from "@/lib/get-artist-images";
import { ArtistProjectsSection } from "@/components/ArtistProjectsSection";
import Link from "next/link";
import { ImgWithCaption } from "@/components/viz/ImgWithCaption";

const ARTIST = "dominic-roye";

export default function Page() {
  const infos = artistList.find((a) => a.folder === ARTIST);
  if (!infos) {
    return null;
  }
  const allImages = getArtistImages(ARTIST);

  return (
    <>
      <ArtistHero artist={infos} />

      <Spacing />

      <div className="wrapper">
        <div className="mb-12">
          <p className="drop-cap">
            Dominic Royé is a <b>climatologist</b> and Ramón y Cajal researcher
            at the Misión Biológica de Galicia (MBG-CSIC) in Santiago de
            Compostela, where he leads the BIOCLIMA group. His scientific work
            focuses on biometeorology, climate extremes, and the relationship
            between <b>climate and health</b>, especially heat&apos;s impact on
            mortality.
          </p>
          <p>
            Alongside research, he is an <b>R educator</b> and science
            communicator. He teaches cartography and data visualization, writes
            about maps and R, and is writing a book on data visualization. He
            also co-founded the{" "}
            <a href="https://visualisingclimate.com" target="_blank">
              Visualising Climate
            </a>{" "}
            conference and the
            famous <b>#30DayChartChallenge</b>.
          </p>
        </div>

        <div className="full-bleed">
          <div className="max-w-[800px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  <Link href="/artist/dominic-roye/shapes-of-rivers">
                    The Shapes of Rivers
                  </Link>
                  , Dominic&apos;s favorite piece.
                </span>
              }
              img={`/project/${ARTIST}/shapes-of-rivers/01-full.webp`}
            />
          </div>
        </div>

        <div className="my-12">
          <p>
            In his personal projects he explores how{" "}
            <b>geographic data can become visual objects</b>: the shapes of the
            world&apos;s rivers, or the{" "}
            <Link href="/artist/dominic-roye/cities-building-age">
              age of every building
            </Link>{" "}
            in cities like València.
          </p>
          <p>
            He advocates for <b>data literacy and graphicacy</b> as a way to
            build power and effect change.
          </p>
        </div>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  The same rivers, split by continent.
                </span>
              }
              img={`/project/${ARTIST}/shapes-of-rivers/02-full.webp`}
            />
          </div>
        </div>

        <p>
          His tools are mainly <b>R (tidyverse)</b>, plus vector editing for
          posters and prints.
        </p>

        <p className="text-sm mb-12">
          Find Dominic on{" "}
          <a href="https://bsky.app/profile/drxeo.eu" target="_blank">
            Bluesky
          </a>
          ,{" "}
          <a href="https://www.linkedin.com/in/dominicroye/" target="_blank">
            LinkedIn
          </a>{" "}
          and{" "}
          <a href="https://www.instagram.com/dr_xeo/" target="_blank">
            Instagram
          </a>
          .
        </p>

        <ArtistGallerySection imgs={allImages} />

        <Spacing />

        <ArtistProjectsSection artistId={ARTIST} />

        <Spacing />
      </div>

      <Contact />
    </>
  );
}
