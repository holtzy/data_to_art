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

const PROJECT = "eurovision";
const AUTHOR = "chloe-msset";

const img = (file: string) => `/project/${AUTHOR}/${PROJECT}/${file}`;

// An artwork shown next to its legend, both uncropped and at the same height.
// Widths are proportional to the source images (artwork 2305px, legend 1296px).
const WithLegend = ({
  artwork,
  legend,
  caption,
}: {
  artwork: string;
  legend: string;
  caption: React.ReactNode;
}) => (
  <figure className="full-bleed my-12">
    <div className="max-w-[860px] mx-auto px-4">
      <div className="flex gap-4 items-start">
        <img src={img(artwork)} alt="" className="min-w-0" style={{ flex: 2305 }} />
        <img
          src={img(legend)}
          alt="Legend"
          className="min-w-0 border"
          style={{ flex: 1296 }}
        />
      </div>
      <figcaption className="text-sm text-gray-500 mt-2 text-center">
        {caption}
      </figcaption>
    </div>
  </figure>
);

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
          <i>&laquo;&nbsp;Of course Denmark votes for Sweden!&nbsp;&raquo;</i>{" "}
          As far as Chloé remembers, every Eurovision Song Contest she watched
          was met by the same remarks: the votes are decided by the{" "}
          <b>relationships between countries</b>, not by the quality of the
          performances.
        </p>
        <p>
          Well, is that really true? What does the data say? What is the{" "}
          <b>&laquo;&nbsp;X factor&nbsp;&raquo;</b>, the variable that makes a
          performance resonate across the continent?
        </p>

        <div className="full-bleed">
          <div className="max-w-[480px] mx-auto">
            <ImgWithCaption
              caption={<span>Italy&apos;s Eurovision fans.</span>}
              img={img("01-full.webp")}
            />
          </div>
        </div>

        <p>
          For Chloé, Eurovision is a <b>record of European history</b>. Voting
          patterns reveal networks of influence, support and sometimes mutual
          boycotts, rooted in language, politics, past wars and today&apos;s
          migration within Europe.
        </p>

        <h2>Italy&apos;s favorites</h2>
        <p>
          The first piece looks at who Italy votes for, from 1990 to 2025.
        </p>
        <ul>
          <li>
            Each row is <b>one country</b> Italy can vote for, from its
            favorite (Albania) at the top to its least favorite at the bottom.
          </li>
          <li>
            Each mark is <b>one contest</b>. The wider the mark, the{" "}
            <b>higher the score</b> Italy gave; thin marks are rare, low
            votes.
          </li>
          <li>
            Colors show the <b>region</b> of the country: Central, Western,
            Northern, Eastern and Southern Europe, the Balkans, and others.
          </li>
        </ul>

        <WithLegend
          artwork="02-full.webp"
          legend="03-full.webp"
          caption="Italy's Eurovision favorites, 1990 – 2025, with its legend."
        />

        <h2>Following the migrants</h2>
        <p>
          Do countries vote for the countries their people moved to, or came
          from? Chloé put the votes side by side with{" "}
          <b>migration data from the United Nations</b> (international migrant
          stock by country of origin and destination).
        </p>
        <ul>
          <li>
            Each row is <b>one country of origin</b>, and the columns follow
            time, from <b>1990 to 2024</b>.
          </li>
          <li>
            The wider the block, the <b>more people</b> from that country live
            in Italy.
          </li>
          <li>Only countries taking part in Eurovision are shown.</li>
        </ul>

        <WithLegend
          artwork="04-full.webp"
          legend="05-full.webp"
          caption="Migration flow to Italy, 1990 – 2024, with its legend."
        />

        <div className="full-bleed">
          <div className="max-w-[480px] mx-auto">
            <ImgWithCaption
              caption={<span>And the other way round: migration out of Italy.</span>}
              img={img("06-full.webp")}
            />
          </div>
        </div>

        <p>
          The same system can be applied to any country. Here is Ukraine in
          2024, with people arriving on the left and leaving on the right.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1100px] mx-auto">
            <ImgWithCaption
              caption={<span>Eurovision migration flow, Ukraine, 2024.</span>}
              img={img("07-full.webp")}
            />
          </div>
        </div>

        <h2>From program to craft</h2>
        <p>
          All these pieces are <b>generated by a program</b>. Here, voting
          patterns unfold contest after contest.
        </p>

        <figure className="full-bleed my-12">
          <div className="max-w-[360px] mx-auto">
            <img
              src={img("voting-patterns.gif")}
              alt="Animated Eurovision voting patterns"
              className="w-full"
            />
          </div>
        </figure>

        <p>
          The generated images are then a base for <b>physical works</b>:
          paintings, tapestries and curtains, where the imperfections of
          craftsmanship soften the conclusions of the data analysis.
        </p>

        <p>
          Behind every &laquo;&nbsp;Denmark votes for Sweden&nbsp;&raquo; hides
          a story of languages, borders and people on the move.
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
