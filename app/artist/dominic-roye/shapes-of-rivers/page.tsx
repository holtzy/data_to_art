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

const PROJECT = "shapes-of-rivers";
const AUTHOR = "dominic-roye";

const img = (file: string) => `/project/${AUTHOR}/${PROJECT}/${file}`;

export default function Page() {
  const projectInfo = projectList.find((p) => p.folder === PROJECT);
  if (!projectInfo) return null;
  const artistInfo = artistList.find((a) => a.folder === projectInfo.artist);
  if (!artistInfo) return null;

  const imagesTop = ["01-medium.webp", "02-medium.webp", "03-medium.webp"];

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
          What do the world&apos;s rivers look like when you take away the map?
          <i> The Shapes of Rivers</i> redraws every major river{" "}
          <b>from its source to its mouth</b>, all starting from the same point.
          Together, they form a single glowing <b>drop</b>.
        </p>
        <p>
          The idea started while Dominic was experimenting with river names,
          drawing shapes using only the names themselves. That made him wonder
          how river shapes could be visualised{" "}
          <b>without depending on their real geographic location</b>. The drop
          shape emerged from that question, completely unexpectedly.
        </p>

        <div className="full-bleed">
          <div className="max-w-[800px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  The world&apos;s rivers, each drawn from its source (bottom)
                  to its mouth. A few major rivers are highlighted in white.
                </span>
              }
              img={img("01-full.webp")}
            />
          </div>
        </div>

        <h2>How to read it</h2>
        <ul>
          <li>
            Each line is <b>one river</b>, traced from its source to its mouth.
          </li>
          <li>
            Every river starts from <b>the same point</b> and is scaled to{" "}
            <b>the same length</b>, so only the shape of its course remains.
          </li>
          <li>
            A few major rivers, such as the Amazon, the Nile or the Danube, are
            highlighted in <b>white</b>.
          </li>
        </ul>
        <p>
          The data comes from the <b>GSriver</b> global river dataset. By
          default, the interactive page shows rivers of 520 km or longer: about
          1,457 rivers.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  The same rivers split by continent, each one with its own
                  color.
                </span>
              }
              img={img("02-full.webp")}
            />
          </div>
        </div>

        <p>
          Dominic first built the static version <b>entirely in R</b>. Then he
          thought an interactive version could be interesting, so he rebuilt it
          with <b>HTML canvas and JavaScript</b>. The printed poster carries a
          QR code linking to the interactive page, where you can zoom, filter
          and compare rivers.
        </p>

        <div className="full-bleed">
          <div className="max-w-[640px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  The poster, with a QR code to the interactive version.
                </span>
              }
              img={img("03-full.webp")}
            />
          </div>
        </div>

        <p>
          Stripped of their geography, the world&apos;s rivers turn out to share
          one common shape.
        </p>

        <div className="mt-4">
          <Link
            href={projectInfo.link}
            target="_blank"
            className={cn(buttonVariants())}
          >
            Explore the interactive version
          </Link>
        </div>

        <Spacing />

        <PrevAndNextProjectLinks currentProject={PROJECT} />
      </div>
    </>
  );
}
