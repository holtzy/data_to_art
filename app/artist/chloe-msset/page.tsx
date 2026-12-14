import { artistList } from "@/lib/artist-list";
import ArtistHero from "@/components/ArtistHero";
import { Spacing } from "@/components/Spacing";
import { Contact } from "@/components/Contact";
import { ArtistGallerySection } from "@/components/ArtistGallerySection";
import { getArtistImages } from "@/lib/get-artist-images";
import { ArtistProjectsSection } from "@/components/ArtistProjectsSection";
import Link from "next/link";
import { ImgWithCaption } from "@/components/viz/ImgWithCaption";
import { QuoteSection } from "@/components/QuoteSection";

const ARTIST = "chloe-msset";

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
            Chloé Msset is an artist based in <b>Marseille</b>, working at the
            crossroads of <b>data visualization and contemporary art</b>. She
            creates visual investigations from data that may seem trivial or
            overlooked, and transforms them into <b>abstract pieces</b>.
          </p>
        </div>

        <QuoteSection text="For me, data analysis is almost a form of divination." />

        <div className="my-12">
          <p>
            Her formulas generate <b>signs open to interpretation</b> rather
            than truths. Often reshuffling the same dataset, she explores how
            small variations, from sampling to sorting the data, can challenge
            the apparent certainty of previous conclusions and{" "}
            <b>produce new graphic forms</b>.
          </p>
        </div>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  <Link href="/artist/chloe-msset/mires">Mires</Link>: one
                  season of French public TV primetime, month by month.
                </span>
              }
              img={`/project/${ARTIST}/mires/01-full.webp`}
            />
          </div>
        </div>

        <div className="my-12">
          <p>
            Her generated pieces are often a starting point for{" "}
            <b>physical works</b>: paintings, tapestries and curtains, where
            the imperfections of craftsmanship soften the conclusions of the
            data analysis. Her{" "}
            <Link href="/artist/chloe-msset/eurovision">Eurovision</Link>{" "}
            series is a good example.
          </p>
        </div>

        <div className="full-bleed">
          <div className="max-w-[480px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  Italy&apos;s Eurovision fans, from the{" "}
                  <Link href="/artist/chloe-msset/eurovision">Eurovision</Link>{" "}
                  series.
                </span>
              }
              img={`/project/${ARTIST}/eurovision/01-full.webp`}
            />
          </div>
        </div>

        <p className="text-sm mb-12">
          Find Chloé on{" "}
          <a href="https://www.instagram.com/chloemsset/" target="_blank">
            Instagram
          </a>{" "}
          and{" "}
          <a
            href="https://www.linkedin.com/in/chlo%C3%A9-msset-22786a47/"
            target="_blank"
          >
            LinkedIn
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
