import { artistList } from "@/lib/artist-list";
import ArtistHero from "@/components/ArtistHero";
import { Spacing } from "@/components/Spacing";
import { Contact } from "@/components/Contact";
import { ArtistGallerySection } from "@/components/ArtistGallerySection";
import { getArtistImages } from "@/lib/get-artist-images";
import { ArtistProjectsSection } from "@/components/ArtistProjectsSection";
import Link from "next/link";
import { ImgWithCaption } from "@/components/viz/ImgWithCaption";

const ARTIST = "tiziana-alocci";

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
            Tiziana Alocci works where <b>data, art and technology</b>{" "}
            converge. Her practice explores the unseen dimensions of life: city
            soundscapes, biometric traces, personal archives, scents and
            memory, translating them into <b>visual and sonic narratives</b>.
          </p>
          <p>
            Often described as a form of <b>&ldquo;behavioural
            cartography&rdquo;</b>, her work maps the subtleties of
            contemporary living, transforming raw information into experiences
            that are at once analytical and deeply human.
          </p>
        </div>

        <div className="full-bleed">
          <div className="max-w-[640px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  <Link href="/artist/tiziana-alocci/nature-in-c-major">
                    Nature in C Major
                  </Link>
                  , made for Gucci at Milan Design Week 2025.
                </span>
              }
              img={`/project/${ARTIST}/nature-in-c-major/01-full.webp`}
            />
          </div>
        </div>

        <div className="my-12">
          <p>
            Her commissions span cultural institutions, global brands and
            musicians, including <b>Gucci</b>, <b>The National Gallery</b>{" "}
            (London), the <b>British Library</b>, Google, Lufthansa Group, the
            BBC, David Gilmour, The Orb, The Guardian, Condé Nast and JP Morgan.
            Her work has been exhibited at UNIT London, Fondation EDF, C3 in
            Mexico City, Milan Design Week and the Royal Danish Academy.
          </p>
        </div>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  <Link href="/artist/tiziana-alocci/frequencies-of-belonging">
                    Frequencies of Belonging
                  </Link>{" "}
                  on top of the Torre Piacentini, Genoa.
                </span>
              }
              img={`/project/${ARTIST}/frequencies-of-belonging/01-full.webp`}
            />
          </div>
        </div>

        <div className="my-12">
          <p>
            Teaching is central to her practice. Since 2018 she has been an{" "}
            <b>Associate Lecturer at the University of the Arts London</b>, and
            she guest lectures worldwide, at CENTRO (Mexico City), Harbour Space
            (Bangkok) and the Moholy-Nagy University of Art and Design
            (Budapest). Her TEDx talk,{" "}
            <i>How Sound Data Can Recreate Lost Memories</i>, distils her
            research into how data and sound can preserve fleeting moments.
          </p>
          <p>
            In 2017 she co-founded <b>Market Café Magazine</b>, the world&apos;s
            first independent publication dedicated to data visualisation. Her
            book <i>Absent Data</i> comes out in February 2027.
          </p>
        </div>

        <p className="text-sm mb-12">
          Find Tiziana on{" "}
          <a href="https://www.instagram.com/tiz.alocci/" target="_blank">
            Instagram
          </a>{" "}
          and{" "}
          <a href="https://www.linkedin.com/in/tizianaa/" target="_blank">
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
