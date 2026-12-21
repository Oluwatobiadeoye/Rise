import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { MembersSection } from "@/components/team/MembersSection";
import { TeamGrid } from "@/components/team/TeamGrid";

export const metadata = pageMetadata({
  title: "Our team",
  description:
    "Meet the professionals, mentors, and community leaders behind RISE Initiative, committed to empowering young people and driving sustainable community development.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our team"
        title="The people behind RISE."
        lede="RISE Initiative is led by its Founding Executives, who set the organisation's direction, and supported by members who help bring its work to life."
      />
      <TeamGrid />
      <MembersSection />
    </>
  );
}
