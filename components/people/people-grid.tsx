"use client";

import { motion } from "motion/react";
import { QuoteCard } from "@/components/shared/quote-card";
import { PersonQuote } from "@/types/content";
import { staggerContainer, staggerItem } from "@/lib/motion";

type PeopleGridProps = {
  people: PersonQuote[];
};

export function PeopleGrid({ people }: PeopleGridProps) {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0"
    >
      {people.map((person) => (
        <motion.div
          key={person.name}
          variants={staggerItem}
          className="min-w-[340px] snap-center lg:min-w-0"
        >
          <QuoteCard person={person} />
        </motion.div>
      ))}
    </motion.section>
  );
}
