"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { track } from "@/lib/analytics";
import { lanes } from "@/lib/site";
import { Arrow, Photo } from "./primitives";

const photos = {
  gc: {
    name: "striping-crew",
    alt: "Crew member running a line-striping machine, laying yellow no-parking hatching on fresh asphalt",
    caption: "Illustrative photo — striping in progress",
    pos: "object-[35%_center]",
  },
  pm: {
    name: "aerial-lot-island",
    alt: "Aerial view of a finished commercial parking lot with fresh stall lines, stop bars, and accessible spaces",
    caption: "Illustrative photo — a finished lot",
    pos: "object-[20%_center]",
  },
} as const;

export function Lanes() {
  return (
    <Tabs
      defaultValue="gc"
      className="gap-0"
      onValueChange={(v) => track("lane_selected", { lane: String(v) })}
    >
      <TabsList
        variant="line"
        aria-label="Choose your role"
        className="grid h-auto! w-full grid-cols-1 gap-0 border-y border-line-inv p-0 sm:grid-cols-2"
      >
        {(["gc", "pm"] as const).map((k, i) => (
          <TabsTrigger
            key={k}
            value={k}
            className="group/t h-auto min-h-20 justify-start gap-4 border-0 px-0 py-5 text-left whitespace-normal text-steel-light after:hidden hover:text-concrete data-active:text-concrete max-sm:not-last:border-b max-sm:not-last:border-line-inv sm:px-6 sm:first:pl-0 sm:last:border-l sm:last:border-line-inv"
          >
            <span className="size-4 flex-none border-2 border-current transition-colors group-data-active/t:border-traffic group-data-active/t:bg-traffic" />
            <span className="meta hidden text-steel-light md:inline">Lane 0{i + 1}</span>
            <span className="h-item text-2xl md:text-3xl">{lanes[k].tab}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {(["gc", "pm"] as const).map((k) => {
        const lane = lanes[k];
        const ph = photos[k];
        return (
          <TabsContent key={k} value={k} keepMounted className="pt-10 text-base md:pt-14">
            <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="h-item max-w-[18ch] text-4xl md:text-5xl">{lane.title}</h3>
                <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-steel-light">
                  {lane.lede}
                </p>
                <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
                  {lane.points.map(([t, d]) => (
                    <div key={t} className="border-t border-line-inv py-5">
                      <dt className="font-bold">{t}</dt>
                      <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-steel-light">{d}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <figure className="lg:sticky lg:top-28">
                  <Photo
                    name={ph.name}
                    alt={ph.alt}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="photo-zoom aspect-[16/10]"
                    imgClassName={ph.pos}
                  />
                  <figcaption className="meta mt-3 text-steel-light">{ph.caption}</figcaption>
                  <a href="#estimate" className="cta mt-6 w-full">
                    {lane.cta} <Arrow />
                  </a>
                </figure>
              </div>
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
