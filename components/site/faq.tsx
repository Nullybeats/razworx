"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <Accordion defaultValue={[0]} className="border-t-2 border-asphalt">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={i} className="border-b border-line">
          <AccordionTrigger className="h-item items-center gap-6 py-6 text-2xl hover:no-underline md:text-[1.75rem] [&_svg]:size-6! [&_svg]:text-asphalt!">
            <span className="flex items-baseline gap-5">
              <span className="meta hidden w-6 flex-none text-steel sm:inline">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{f.q}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent
            keepMounted
            className="max-w-[68ch] pb-7 text-base leading-relaxed text-[#4a4a4a] sm:pl-11"
          >
            <p>{f.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
