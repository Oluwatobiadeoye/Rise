import type { ReactNode } from "react";
import Link from "next/link";
import { routes, contactEmail } from "@/lib/site";

const linkClass =
  "font-semibold text-primary underline-offset-2 transition-colors hover:text-primary-press hover:underline";

export type Faq = {
  question: string;
  // Rendered answer; may contain inline links, so it is a ReactNode.
  answer: ReactNode;
  // Plain-text equivalent used for the FAQPage structured-data graph.
  plainText: string;
};

export const faqs: ReadonlyArray<Faq> = [
  {
    question: "Who is eligible for the mentorship programme?",
    answer: (
      <>
        Our structured mentorship runs under RISE Horizons, our tertiary
        programme for students in tertiary institutions affiliated with Oyo town.
        It pairs them with experienced professionals for career guidance
        and personal development.{" "}
        <Link href={routes.mentee} className={linkClass}>
          Apply to be a mentee
        </Link>
        .
      </>
    ),
    plainText:
      "Our structured mentorship runs under RISE Horizons, our tertiary programme for students in tertiary institutions affiliated with Oyo town. It pairs them with experienced professionals for career guidance and personal development.",
  },
  {
    question: "How do I join the professional community in Oyo town?",
    answer:
      "Early-career and established professionals affiliated with Oyo town can join through the RISE Impact Network, our professional community for networking, mentorship, and knowledge sharing.",
    plainText:
      "Early-career and established professionals affiliated with Oyo town can join through the RISE Impact Network, our professional community for networking, mentorship, and knowledge sharing.",
  },
  {
    question: "How can my school partner with RISE Initiative?",
    answer: (
      <>
        We welcome partnerships with secondary schools through RISE Foundations
        (leadership clubs, mentorship, and educational support). To explore
        working together, email us at{" "}
        <a href={`mailto:${contactEmail}`} className={linkClass}>
          {contactEmail}
        </a>
        .
      </>
    ),
    plainText:
      "We welcome partnerships with secondary schools through RISE Foundations (leadership clubs, mentorship, and educational support). To explore working together, email us at hello@risedevinitiative.org.",
  },
  {
    question:
      "Is RISE Initiative a registered non-governmental organisation (NGO)?",
    answer:
      "RISE Development Initiative, the corporate body behind RISE Initiative, is registered with Nigeria's Corporate Affairs Commission (CAC) under registration number 10033772.",
    plainText:
      "RISE Development Initiative, the corporate body behind RISE Initiative, is registered with Nigeria's Corporate Affairs Commission (CAC) under registration number 10033772.",
  },
];
