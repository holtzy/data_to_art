"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

// Kit (ConvertKit) inline form. The embed script renders the form right next
// to where the <script> tag sits, so we append it inside a container on mount.
const KIT_FORM_UID = "256ff54468";
const KIT_FORM_SRC = `https://prodigious-trailblazer-3628.kit.com/${KIT_FORM_UID}/index.js`;

const KitForm = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    // Guard against double-mount in dev (React strict mode).
    if (!container || container.querySelector("script")) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = KIT_FORM_SRC;
    script.dataset.uid = KIT_FORM_UID;
    container.appendChild(script);
  }, []);

  return <div ref={ref} className="w-full flex justify-center" />;
};

export const Contact = () => {
  return (
    <section id="newsletter" className="full-bleed bg-repeat bg-[length:auto]">
      <div
        style={{ backgroundImage: "url('/asset/texture.png')" }}
        className="flex justify-center items-center min-h-[600px] py-16"
      >
        <div className="flex flex-col justify-center items-center max-w-[700px] mx-auto bg-white/90 py-16 px-10 text-black">
          {/* Both curators, so the section doesn't read as a one-person project */}
          <Link href="/about" className="flex -space-x-3 mb-6 no-underline">
            {[
              { src: "/asset/marthe-viallet.jpg", name: "Marthe Viallet" },
              { src: "/asset/yan-holtz.png", name: "Yan Holtz" },
            ].map(({ src, name }) => (
              <img
                key={name}
                src={src}
                alt={name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white"
              />
            ))}
          </Link>
          <h2 className="!mt-0 mb-4 border-none text-center">Stay in the loop</h2>
          <p className="mb-6 text-center max-w-lg">
            We&apos;re <Link href="/about">Marthe and Yan</Link>, the two
            curators behind Data To Art. Join the newsletter to hear when{" "}
            <b>new artists</b> join the gallery, and get the{" "}
            <b>dataviz projects and tips</b> we&apos;re working on.
          </p>
          <KitForm />
        </div>
      </div>
    </section>
  );
};
