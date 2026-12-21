import { Eyebrow } from "@/components/shared/Eyebrow";
import { Container } from "@/components/shared/Container";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { hasBio, team } from "@/lib/team";

// Surface members with written bios first; "coming soon" members fall to the
// bottom. Stable sort keeps the canonical draft order within each group.
const ordered = [...team].sort(
  (a, b) => Number(hasBio(b)) - Number(hasBio(a)),
);

/** The team roster as a vertical stack of full-width member rows. */
export function TeamGrid() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="team-grid-heading">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Leadership</Eyebrow>
          <h2
            id="team-grid-heading"
            className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            Founding Executives
          </h2>
          <p className="mt-3 leading-relaxed text-slate">
            The professionals, mentors, and community leaders setting the
            organisation&apos;s direction and driving its mission forward.
          </p>
        </div>
        <ul className="mt-12 flex flex-col gap-12 sm:gap-16">
          {ordered.map((member, index) => (
            <TeamMemberCard
              key={member.slug}
              member={member}
              divider={index < ordered.length - 1}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
