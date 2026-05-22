"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { PersonQuote } from "@/types/content";

type QuoteCardProps = {
  person: PersonQuote;
};

export function QuoteCard({ person }: QuoteCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group overflow-hidden rounded-2xl border border-white/5 bg-[#141414] transition-colors duration-300 hover:border-orange-500/20"
    >
      <div className="grid md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative min-h-64 overflow-hidden">
          <Image
            src={person.image}
            alt={person.name}
            width={800}
            height={800}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
        <div className="space-y-4 p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
              {person.relation}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              {person.name}
            </h2>
          </div>
          <p className="text-sm leading-7 text-neutral-400">{person.quote}</p>
          {person.reflection ? (
            <p className="text-sm leading-7 text-neutral-500 italic border-l border-orange-500/20 pl-3">
              {person.reflection}
            </p>
          ) : null}
          {person.tags?.length ? (
            <ul className="flex flex-wrap gap-2">
              {person.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-orange-500/20 bg-orange-500/5 px-3 py-1 text-xs font-medium text-orange-400"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
