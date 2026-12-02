"use client";

import { Accordion } from "@base-ui/react/accordion";
import { cn } from "cn";
import { Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export type AccordionEntry = {
  id: string;
  question: string;
  answer: string;
};

/**
 * Acordeón accesible construido con Base UI (roles, aria-expanded y teclado)
 * y una microinteracción de Motion que muestra el cambio de estado.
 */
export function FaqAccordion({
  items,
  label,
}: {
  items: readonly AccordionEntry[];
  label: string;
}) {
  const [value, setValue] = useState<string[]>(
    items.length > 0 ? [items[0].id] : [],
  );
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.24;

  return (
    <Accordion.Root
      value={value}
      onValueChange={(next) => setValue(next)}
      className="border-t border-line-light"
      aria-label={label}
    >
      {items.map((item, index) => {
        const open = value.includes(item.id);

        return (
          <Accordion.Item
            key={item.id}
            value={item.id}
            className={cn(
              "border-b border-line-light transition-colors duration-200",
              open && "bg-cyan/[0.03]",
            )}
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-start gap-4 py-6 text-left transition-colors hover:text-cyan sm:gap-6">
                <span className="mt-1.5 font-mono text-[0.7rem] tabular-nums tracking-[0.12em] text-cyan">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 text-lg font-medium tracking-[-0.015em] sm:text-xl",
                    open ? "text-cyan" : "text-ice",
                  )}
                >
                  {item.question}
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: open ? 45 : 0 }}
                  transition={{ duration }}
                  className={cn(
                    "mt-0.5 grid size-8 shrink-0 place-items-center border text-cyan transition-colors",
                    open
                      ? "border-cyan bg-cyan/10 shadow-[0_0_18px_rgba(0,217,255,0.2)]"
                      : "border-line-light group-hover:border-cyan group-hover:bg-cyan/5",
                  )}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </motion.span>
              </Accordion.Trigger>
            </Accordion.Header>

            <Accordion.Panel keepMounted className="faq-panel">
              <motion.div
                animate={{ opacity: open ? 1 : 0, y: open ? 0 : 8 }}
                transition={{ duration }}
                className="border-l border-cyan/40 pb-7 pl-4 sm:ml-[3.25rem] sm:pl-5"
              >
                <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {item.answer}
                </p>
              </motion.div>
            </Accordion.Panel>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  );
}
