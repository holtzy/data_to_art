"use client";

import { PrevAndNextProjectLinks } from "@/components/PrevAndNextProjectLinks";
import { ProjectHero } from "@/components/ProjectHero";
import { QuoteSection } from "@/components/QuoteSection";
import { Spacing } from "@/components/Spacing";
import { buttonVariants } from "@/components/ui/button";
import { ImgWithCaption } from "@/components/viz/ImgWithCaption";
import { artistList } from "@/lib/artist-list";
import { projectList } from "@/lib/project-list";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PROJECT = "mires";
const AUTHOR = "chloe-msset";

const img = (file: string) => `/project/${AUTHOR}/${PROJECT}/${file}`;

const COLORS: [string, string][] = [
  ["#dcdcdc", "Political shows"],
  ["#ffff00", "Entertainment & sitcoms"],
  ["#00ffff", "Reports & social affairs"],
  ["#00ff00", "Science & nature"],
  ["#ff00ff", "Art & history"],
  ["#ff0000", "Sport"],
  ["#0000ff", "Crime drama"],
  ["#14103f", "Other drama"],
];

export default function Page() {
  const projectInfo = projectList.find((p) => p.folder === PROJECT);
  if (!projectInfo) return null;
  const artistInfo = artistList.find((a) => a.folder === projectInfo.artist);
  if (!artistInfo) return null;

  const imagesTop = ["01-medium.webp", "02-medium.webp", "04-medium.webp"];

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
          What tools do citizens have to choose between candidates in an
          election year in France? <b>How much time is dedicated to political
          debate</b> when it matters most?
        </p>
        <p>
          To find out, Chloé visualized the programs of the{" "}
          <b>French public TV channels at primetime</b>, over the TV season
          leading to the <b>2017 presidential election</b>.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={<span>France 2, September 2016 – June 2017.</span>}
              img={img("01-full.webp")}
            />
          </div>
        </div>

        <QuoteSection text="The media may not tell us who to vote for, but they shape what we think about when making our voting decisions." />
        <p className="text-sm text-center -mt-12 mb-12">
          <i>Presidential elections: media and political behaviors</i>, Cevipof,
          2017.
        </p>

        <h2>How to read it</h2>
        <ul>
          <li>
            Each piece is <b>one channel</b>.
          </li>
          <li>
            Each line is <b>one month</b> of primetime programs, from{" "}
            <b>September 2016</b> at the top to <b>June 2017</b> at the bottom.
          </li>
          <li>Each color is a type of program:</li>
        </ul>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 my-6 text-sm">
          {COLORS.map(([color, label]) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className="inline-block w-5 h-5 border shrink-0"
                style={{ background: color }}
              />
              {label}
            </div>
          ))}
        </div>
        <p>
          Grey, the color of politics, stays a thin strip on the left, squeezed
          by entertainment, reports and drama.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={<span>France 3.</span>}
              img={img("02-full.webp")}
            />
          </div>
        </div>

        <div className="full-bleed my-12">
          <div className="max-w-[1100px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure>
              <img src={img("03-full.webp")} alt="France Ô" className="w-full" />
              <figcaption className="text-sm text-gray-500 mt-2 text-center">
                France Ô.
              </figcaption>
            </figure>
            <figure>
              <img src={img("04-full.webp")} alt="Arte" className="w-full" />
              <figcaption className="text-sm text-gray-500 mt-2 text-center">
                Arte.
              </figcaption>
            </figure>
          </div>
        </div>

        <p>
          Seen from a distance, each channel becomes a test card, a{" "}
          <i>mire</i>: an abstract signal of what we were shown while we were
          making up our minds.
        </p>

        <div className="mt-4">
          <Link
            href={projectInfo.link}
            target="_blank"
            className={cn(buttonVariants())}
          >
            See the project on Chloé&apos;s website
          </Link>
        </div>

        <Spacing />

        <PrevAndNextProjectLinks currentProject={PROJECT} />
      </div>
    </>
  );
}
