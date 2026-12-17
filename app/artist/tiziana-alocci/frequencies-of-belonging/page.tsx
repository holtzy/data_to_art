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

const PROJECT = "frequencies-of-belonging";
const AUTHOR = "tiziana-alocci";

const img = (file: string) => `/project/${AUTHOR}/${PROJECT}/${file}`;

export default function Page() {
  const projectInfo = projectList.find((p) => p.folder === PROJECT);
  if (!projectInfo) return null;
  const artistInfo = artistList.find((a) => a.folder === projectInfo.artist);
  if (!artistInfo) return null;

  const imagesTop = ["02-medium.webp", "04-medium.webp", "08-medium.webp"];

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
          What defines a home? A person, a sound, or perhaps a moment of
          stillness? <i>Frequencies of Belonging</i> explores what{" "}
          <b>belonging</b> really means, beyond geography and beyond
          architecture.
        </p>
        <p>
          It is a <b>site-adaptive audiovisual installation</b> that merges
          emotional data, voice archives and real-time visuals. It premiered on
          April 11th, 2025, on top of the <b>Torre Piacentini</b>, the tallest
          building in Genoa.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1100px] mx-auto">
            <ImgWithCaption
              caption={
                <span>
                  The Torre Piacentini, Genoa. Drone footage courtesy of
                  Perimetral Art and Edoardo Rossi.
                </span>
              }
              img={img("01-full.webp")}
            />
          </div>
        </div>

        <QuoteSection text="What does home mean to you?" />

        <h2>The data: 100 voices</h2>
        <p>
          The project began with an <b>open call on Instagram</b>, asking
          people to answer that single question with their voice. Over{" "}
          <b>100 people</b> replied.
        </p>
        <p>
          The recordings were treated not as raw material but as{" "}
          <b>human data</b>: sonic traces of identity, memory, absence and
          presence. A dedicated page now collects new voice notes, a growing
          digital archive of what home means.
        </p>

        <div className="full-bleed">
          <div className="max-w-[640px] mx-auto">
            <ImgWithCaption
              caption={<span>Voices turned into light, high above the city.</span>}
              img={img("07-full.webp")}
            />
          </div>
        </div>

        <h2>How it works</h2>
        <ul>
          <li>
            Each voice is mapped into a set of <b>sonic parameters</b>:
            frequency, amplitude, rhythm, breath and silence.
          </li>
          <li>
            These parameters are <b>sonified and visualised</b> by a custom
            audio-reactive system built in <b>TouchDesigner</b>.
          </li>
          <li>
            The result is <b>generative and real-time</b>: the forms keep
            evolving, shaped by the nuance and emotion in each voice.
          </li>
        </ul>

        <div className="full-bleed">
          <div className="max-w-[640px] mx-auto">
            <ImgWithCaption
              caption={<span>The custom system running in TouchDesigner.</span>}
              img={img("10-full.webp")}
            />
          </div>
        </div>

        <h2>A 128 m² LED wall</h2>
        <p>
          On the rooftop, the installation reclaims a corporate LED billboard of{" "}
          <b>128 m²</b>, turning it into a surface for collective storytelling,
          visible from across the city at dusk.
        </p>

        <div className="full-bleed my-12">
          <div className="max-w-[1100px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure>
              <img src={img("02-full.webp")} alt="" className="w-full" />
            </figure>
            <figure>
              <img src={img("03-full.webp")} alt="" className="w-full" />
            </figure>
          </div>
        </div>

        <h2>The immersive room</h2>
        <p>
          On the 30th floor, a dedicated room hosts a live-streamed version of
          the piece: <b>19 synchronised screens</b> and a multi-channel spatial
          sound system surround the viewer. While the city watches the sky,
          here visitors step into the core of the work, for a slower, more
          introspective encounter with the voices.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1100px] mx-auto">
            <ImgWithCaption
              caption={<span>The immersive room, 30th floor.</span>}
              img={img("04-full.webp")}
            />
          </div>
        </div>

        <div className="full-bleed my-12">
          <div className="max-w-[1100px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure>
              <img src={img("05-full.webp")} alt="" className="w-full" />
            </figure>
            <figure>
              <img src={img("06-full.webp")} alt="" className="w-full" />
            </figure>
          </div>
        </div>

        <h2>Around the world</h2>
        <p>
          Since Genoa, the work has been shown in <b>Times Square</b> (New
          York), Jeju Island, Madrid, Helsinki, Bangkok, London, Milan and the
          Museo Nazionale Romano in Rome. It won the{" "}
          <b>Ecomic Digital Art Award 2026</b>, organised by the Italian
          Ministry of Culture.
        </p>

        <div className="full-bleed">
          <div className="max-w-[1000px] mx-auto">
            <ImgWithCaption
              caption={<span>Another venue for the installation.</span>}
              img={img("09-full.webp")}
            />
          </div>
        </div>

        <p>
          A hundred voices, one question, and a city skyline that listens back.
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
