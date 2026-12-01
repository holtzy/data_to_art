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

const PROJECT = "cities-building-age";
const AUTHOR = "dominic-roye";

const img = (file: string) => `/project/${AUTHOR}/${PROJECT}/${file}`;

export default function Page() {
  const projectInfo = projectList.find((p) => p.folder === PROJECT);
  if (!projectInfo) return null;
  const artistInfo = artistList.find((a) => a.folder === projectInfo.artist);
  if (!artistInfo) return null;

  const imagesTop = [
    "04-medium.webp",
    "02-medium.webp",
    "01-medium.webp",
    "03-medium.webp",
  ];

  return (
    <>
      <ProjectHero
        artist={artistInfo}
        project={projectInfo}
        images={imagesTop}
        marginTopRightColumn={82}
      />

      <div className="wrapper">
        <p className="drop-cap">
          A city&apos;s history, read at a glance. In these maps, every
          building is coloured by its <b>year of construction</b>: from the
          dense old centre in deep red to recent growth in purple. The city is
          cropped to a <b>circle</b> on a black background.
        </p>
        <p>
          The València map <b>went viral</b> on social media, and many people
          said it reminded them of a <b>stained-glass church window</b>.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={<span>València, every building coloured by its age.</span>}
              img={img("01-full.webp")}
            />
          </div>
        </div>

        <h2>How to read it</h2>
        <ul>
          <li>
            Each shape is <b>one building</b>, seen from above.
          </li>
          <li>
            Its colour is its <b>year of construction</b>: deep red before 1890,
            then orange, yellow, green and blue, up to purple after 1999.
          </li>
          <li>
            Only buildings within a circle around the centre are kept (2.5 km
            for València), so streets and the old riverbed appear in black.
          </li>
        </ul>

        <div className="full-bleed">
          <div className="max-w-[800px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  A closer look at València: the old town in red, wrapped by
                  rings of newer neighbourhoods.
                </span>
              }
              img={img("04-full.webp")}
            />
          </div>
        </div>

        <p>
          The data comes from the <b>Spanish Cadastre</b> (Catastro), which
          publishes the footprint of every building together with its year of
          construction. Dominic built the maps in <b>R</b>, and explains the
          whole process step by step on his blog.
        </p>
        <p>
          He then applied the same recipe to other cities, such as Madrid, and
          Paris with data from the French IGN.
        </p>

        <div className="full-bleed">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1200px] mx-auto my-12">
            {[
              { file: "02-full.webp", city: "Madrid" },
              { file: "03-full.webp", city: "Paris" },
            ].map(({ file, city }) => (
              <figure key={file}>
                <img src={img(file)} alt={`${city} by building age`} className="w-full" />
                <figcaption className="text-slate-500 text-sm text-right mt-2">
                  {city}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p>
          Each city ends up with its own pattern, a portrait of how it grew,
          building after building.
        </p>

        <div className="mt-4">
          <Link
            href={projectInfo.link}
            target="_blank"
            className={cn(buttonVariants())}
          >
            Read how it was made
          </Link>
        </div>

        <Spacing />

        <PrevAndNextProjectLinks currentProject={PROJECT} />
      </div>
    </>
  );
}
