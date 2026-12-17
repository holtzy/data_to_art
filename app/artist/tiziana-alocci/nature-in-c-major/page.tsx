"use client";

import { PrevAndNextProjectLinks } from "@/components/PrevAndNextProjectLinks";
import { ProjectHero } from "@/components/ProjectHero";
import { Spacing } from "@/components/Spacing";
import { buttonVariants } from "@/components/ui/button";
import { ImgWithCaption } from "@/components/viz/ImgWithCaption";
import { artistList } from "@/lib/artist-list";
import { projectList } from "@/lib/project-list";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PROJECT = "nature-in-c-major";
const AUTHOR = "tiziana-alocci";

const img = (file: string) => `/project/${AUTHOR}/${PROJECT}/${file}`;

export default function Page() {
  const projectInfo = projectList.find((p) => p.folder === PROJECT);
  if (!projectInfo) return null;
  const artistInfo = artistList.find((a) => a.folder === projectInfo.artist);
  if (!artistInfo) return null;

  const imagesTop = ["01-medium.webp", "03-medium.webp", "02-medium.webp"];

  return (
    <>
      <ProjectHero
        artist={artistInfo}
        project={projectInfo}
        images={imagesTop}
        marginTopRightColumn={82}
      />

      <Spacing />

      <div className="wrapper">
        <p className="drop-cap">
          For the exhibition <i>Gucci | Bamboo Encounters</i> at{" "}
          <b>Milan Design Week 2025</b>, Tiziana looked at bamboo as a{" "}
          <b>living archive</b>: a symbol of resilience, craftsmanship and
          organic evolution.
        </p>
        <p>
          Bamboo has long been an emblem of Gucci&apos;s vision, where
          tradition meets modernity. Tiziana approached it not just as a
          material but as a <b>system</b>, examining its growth patterns,
          structural integrity and cultural symbolism.
        </p>

        <div className="full-bleed">
          <div className="max-w-[640px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  <i>Nature in C Major</i>, visualisation of morphological data
                  from 10 species of bamboo. White archival ink on black paper.
                </span>
              }
              img={img("01-full.webp")}
            />
          </div>
        </div>

        <h2>How to read it</h2>
        <ul>
          <li>
            The piece shows <b>ten commercially significant bamboo species</b>
            , each drawn as a <b>cluster of curved lines</b> that evokes the
            section of a bamboo node.
          </li>
          <li>
            The <b>length of each line</b> is one physical trait of the
            species: height, diameter, and so on.
          </li>
          <li>
            The <b>peaks around the circle</b> are sound: their height is the{" "}
            <b>amplitude</b>, so the volume, of recordings of fire and steam
            bending the bamboo.
          </li>
        </ul>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={<span>Close-up on the ten clusters of lines.</span>}
              img={img("02-full.webp")}
            />
          </div>
        </div>

        <h2>An immersive soundscape</h2>
        <p>
          Tiziana also created the <b>soundscape of the exhibition&apos;s
          Bamboo Forest</b>. It comes from ambient recordings of fire and steam
          interacting with bamboo during the bending process, capturing its
          acoustic nuances and transformative energy.
        </p>
        <p>
          In the artwork, printed in the exhibition&apos;s fanzine, this
          waveform is wrapped into a <b>circle</b>, a gesture that makes the
          cyclical, breathing quality of the sound tangible.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={<span>The artwork, folded into the Gucci fanzine.</span>}
              img={img("03-full.webp")}
            />
          </div>
        </div>

        <div className="full-bleed my-12">
          <div className="max-w-[1000px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure>
              <img src={img("05-full.webp")} alt="" className="w-full" />
              <figcaption className="text-sm text-gray-500 mt-2 text-center">
                The exhibition in a 16th-century cloister in Milan.
              </figcaption>
            </figure>
            <figure>
              <img src={img("06-full.webp")} alt="" className="w-full" />
              <figcaption className="text-sm text-gray-500 mt-2 text-center">
                The artwork&apos;s label in the Bamboo Forest.
              </figcaption>
            </figure>
          </div>
        </div>

        <p>
          An animated version of the visualisation was shared on Gucci&apos;s
          Instagram on April 9th, 2025.
        </p>

        <div className="full-bleed">
          <div className="max-w-[800px] mx-auto">
            <ImgWithCaption
              caption={<span>Preliminary sketch.</span>}
              img={img("04-full.webp")}
            />
          </div>
        </div>

        <p>
          From the lab to the forest, numbers and noise become one quiet,
          breathing portrait of a plant.
        </p>

        <div className="mt-4">
          <Link
            href={projectInfo.link}
            target="_blank"
            className={cn(buttonVariants())}
          >
            See the project on Tiziana&apos;s website
          </Link>
        </div>

        <Spacing />

        <PrevAndNextProjectLinks currentProject={PROJECT} />
      </div>
    </>
  );
}
