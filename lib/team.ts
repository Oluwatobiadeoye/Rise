/**
 * Team roster — single source of truth for the Team page.
 *
 * Members without a `bio` render as "coming soon" cards. Members without a
 * `photo` fall back to a placeholder until a real photograph is supplied.
 */

import type { StaticImageData } from "next/image";
import fareePhoto from "@/public/team/faree.png";
import daraPhoto from "@/public/team/dara.png";
import tobiPhoto from "@/public/team/tobi.png";
import quadriPhoto from "@/public/team/quadri.png";
import ayoPhoto from "@/public/team/ayo.png";
import kunlePhoto from "@/public/team/kunle.png";
import yusufPhoto from "@/public/team/yusuf.jpeg";
import mojetoluwaPhoto from "@/public/team/mojetoluwa.jpeg";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  /** Short professional descriptor, e.g. "Software Engineer". */
  profession?: string;
  /** City, country. */
  location?: string;
  /** Bio paragraphs. Absence drives the "coming soon" card variant. */
  bio?: string[];
  /** School affiliation, woven in as a low-emphasis line on the card. */
  school?: string;
  /** Headshot; falls back to a placeholder when absent. */
  photo?: StaticImageData;
  /** LinkedIn profile URL. */
  linkedin?: string;
  /** Personal website URL. */
  website?: string;
  /** Behance portfolio URL. */
  behance?: string;
  /** Marks a founder; renders a chip above the name on the card. */
  isCoFounder?: boolean;
};

const schoolAffiliations = {
  fggc:
    "Federal Government Girls' College, Owinni Hill, Sabo, Oyo town, Oyo State, class of 2013.",
  eacoed: "EACOED Model High School, Isokun Area, Oyo town, Oyo State, class of 2013.",
  sped: "SPED International Secondary School, Akinmorin, Oyo State, class of 2013.",
  nesto: "Nesto College, Erelu, Oyo town, Oyo State, class of 2013.",
  olivet: "Olivet Baptist High School, Oyo, Oyo State, class of 2025.",
  ijaye: "Ijaye Ojokoro Senior High School, Lagos State, class of 2009.",
} as const;

export const team: ReadonlyArray<TeamMember> = [
  {
    slug: "fareedah-adedeji",
    name: "Eyitayo Fareedah Adedeji",
    role: "Head, Programmes and Operations",
    isCoFounder: true,
    profession: "Banking Professional",
    location: "Lagos, Nigeria",
    photo: fareePhoto,
    bio: [
      "Fareedah is a financial services professional with over seven years of experience across operational leadership, financial governance, business strategy, and public policy research. She currently serves as an Operations Manager at Access Bank Plc, where she leads operational execution, strengthens risk and regulatory compliance frameworks, and optimises banking processes across critical functions.",
      "A former Global Schools Advocate with the United Nations Sustainable Development Solutions Network, Fareedah advances youth leadership and capacity-building initiatives across diverse communities. Her work through RISE Initiative is anchored in the conviction that sustainable societal progress depends on empowering young people with the confidence, skills, and support systems needed to lead and drive positive change.",
    ],
    school: schoolAffiliations.fggc,
    linkedin: "https://www.linkedin.com/in/fareedahadedeji/",
  },
  {
    slug: "oluwadara-adedeji",
    name: "Oluwadara Adedeji",
    role: "Head, Media and Strategy",
    isCoFounder: true,
    profession: "AI Engineer",
    location: "Dublin, Ireland",
    photo: daraPhoto,
    bio: [
      "Dara is an AI researcher and engineer specialising in digital mental health and human-centered AI, with over five years of experience. He is currently a PhD candidate at University College Dublin under the Research Ireland Centre for Research Training in Machine Learning (ML-Labs) programme. Having previously served as the Public Relations Officer of the Society of Electrical and Electronic Engineering Students (SEEES UI), he brings substantial experience in media communications and strategic engagement.",
      "A recipient of multiple awards and scholarships, including the Mastercard Foundation Scholarship, he is committed to empowering young leaders to access global opportunities and drive positive change in their communities. He is passionate about community development, Science, Technology, Engineering, and Mathematics (STEM) education, and mental health.",
    ],
    school: schoolAffiliations.sped,
    linkedin: "https://www.linkedin.com/in/oluwadara-adedeji/",
    website: "https://darasi.me/",
  },
  {
    slug: "kunle-oguntoye",
    name: "Kunle Oguntoye",
    role: "Head, Partnerships and Collaborations",
    profession: "Data Scientist",
    location: "Iowa, United States of America",
    photo: kunlePhoto,
    bio: [
      "Kunle is a data scientist and researcher with over six years of experience spanning academic research, engineering, technology transfer, and asset infrastructure management. He is currently a PhD candidate at Iowa State University, working within the Program for Sustainable Pavement Engineering Research. His work focuses on applying data-driven approaches to infrastructure systems, with particular interest in pavement performance, infrastructure sustainability, and long-term asset optimisation.",
      "Kunle is passionate about data science, politics, and community development.",
    ],
    school: schoolAffiliations.eacoed,
    linkedin: "https://www.linkedin.com/in/kunleoguntoye/",
  },
  {
    slug: "ayo-salaudeen",
    name: "Ayo Salaudeen",
    role: "Head, People and Learning",
    profession: "Researcher",
    location: "Helsinki, Finland",
    photo: ayoPhoto,
    bio: [
      "Ayo is a doctoral researcher in animal breeding and genetics with over three years of experience in research, data analysis, and scientific problem-solving. She currently works as a Research Scientist at the Natural Resources Institute Finland (Luke) while pursuing her PhD in Animal Breeding and Genomics at the University of Helsinki, Finland.",
      "Through her academic and mentoring experiences as a student tutor at the University of Helsinki, she has developed a strong passion for youth development and is committed to helping young people maximise their potential and make meaningful contributions to their communities.",
    ],
    school: schoolAffiliations.sped,
    linkedin: "https://www.linkedin.com/in/ayo-salaudeen-4626511a4/",
  },
  {
    slug: "tobi-adeoye",
    name: "Tobi Adeoye",
    role: "Head, Technology and Innovation",
    profession: "Software Engineer",
    location: "London, United Kingdom",
    photo: tobiPhoto,
    bio: [
      "Tobi is a Software Engineer with over six years of experience across financial services and Big Tech. He currently works as a Senior Software and Artificial Intelligence (AI) Engineer at Meta, building large-scale AI systems for privacy risk identification and mitigation. Prior to Meta, he served as a Vice President (VP) of Software Engineering at Goldman Sachs, leading the development of portfolio management and master data management systems.",
      "Tobi believes deeply in technology as a driver of economic empowerment, particularly across African communities. This drives his passion for mentoring students and early-career professionals as they transition into and grow within the technology industry, empowering the next generation of technology leaders.",
    ],
    school: schoolAffiliations.nesto,
    linkedin: "https://www.linkedin.com/in/oluwatobi-adeoye/",
  },
  {
    slug: "quadri-oseni",
    name: "Abdul-Quadri Olayinka Oseni",
    role: "Head, Community Engagement & Field Operations",
    profession: "Surveyor",
    location: "Lagos, Nigeria",
    photo: quadriPhoto,
    bio: [
      "Abdul-Quadri is a Surveyor and Geospatial Professional with over six years of experience in field operations, mapping, and community-focused projects. He has contributed to major projects, including the construction of Marina Interchange Hub developed in partnership with the Agence Française de Développement (AFD), and has actively supported youth development through the Young Surveyors Network (YSN) Lagos state by organising training, mentorship, and capacity-building programmes.",
      "Having held several leadership positions, including Chairman of the O3 Spell Quest Competition and Convention Chairman at the Junior Chamber International Federal School of Surveying, Oyo, he has developed strong skills in team coordination, stakeholder engagement, and project execution. He believes in using knowledge, leadership, and service to inspire others to pursue excellence, embrace continuous learning, and contribute meaningfully to society. Through his work and volunteer engagements, he hopes to empower young people with the skills, confidence, and opportunities needed to create positive change in their communities and beyond.",
    ],
    school: schoolAffiliations.sped,
    linkedin: "https://www.linkedin.com/in/abdul-quadri-oseni-a72b74197/",
  },
  {
    slug: "yusuf-badmus",
    name: "Yusuf Adewale Badmus",
    role: "Head, Brand and Creative Design",
    profession: "Visual Designer",
    photo: yusufPhoto,
    bio: [
      "Yusuf is a Visual Designer and Digital Marketing Specialist with over seven years of experience helping businesses build their brands and grow their digital presence. He is the Team Lead at Smartech Mediaplus, where he leads creative and digital marketing initiatives. He specialises in brand identity, User Interface and User Experience (UI/UX) and mobile app design, website development, digital advertising and lead generation.",
      "Beyond his professional work, Yusuf is passionate about youth development and digital inclusion. During his undergraduate years at the University of Ibadan, he served as Financial Secretary of the National Association of Oyo State Students and Sports Director of the Department of Geography. He has also contributed to youth career awareness by facilitating an orientation session at Police Public School, Abuja, introducing students to career opportunities in digital technology. He believes in the power of design and technology to create opportunities, solve problems and inspire the next generation to participate in the digital economy.",
    ],
    school: schoolAffiliations.ijaye,
    linkedin: "https://www.linkedin.com/in/badmus-yusuf-36915671",
    behance: "https://www.behance.net/yusufbadmus",
  },
];

export type Member = {
  slug: string;
  name: string;
  role?: string;
  school?: string;
  photo?: StaticImageData;
};

/** General RISE members, shown below the Founding Executives. */
export const members: ReadonlyArray<Member> = [
  {
    slug: "benaiah-mojetoluwa",
    name: "Benaiah Adeyemo Mojetoluwa",
    role: "Graphic Designer and Social Media Manager",
    school: schoolAffiliations.olivet,
    photo: mojetoluwaPhoto,
  },
];

/** True when a member has a written bio (drives the card variant). */
export function hasBio(member: TeamMember): boolean {
  return !!member.bio?.length;
}
