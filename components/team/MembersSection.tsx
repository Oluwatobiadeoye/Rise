import Image from "next/image";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Container } from "@/components/shared/Container";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { members } from "@/lib/team";

/** Team members who are not founding executives, shown as compact cards below the Founding Executives section. */
export function MembersSection() {
  return (
    <section
      className="border-t border-line/70 py-16 sm:py-20"
      aria-labelledby="members-heading"
    >
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Our team</Eyebrow>
          <h2
            id="members-heading"
            className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            Team Members
          </h2>
          <p className="mt-3 leading-relaxed text-slate">
            The team members who work alongside the Founding Executives to
            deliver RISE Initiative&apos;s programmes and communications.
          </p>
        </div>
        <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <li key={member.slug} className="flex flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl shadow-md">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={`Portrait of ${member.name}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                ) : (
                  <ImagePlaceholder
                    label={`Photo of ${member.name}`}
                    rounded="rounded-xl"
                    className="size-full"
                  />
                )}
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                {member.name}
              </h3>
              {member.role ? (
                <p className="mt-1 font-semibold text-primary">{member.role}</p>
              ) : null}
              {member.school ? (
                <p className="mt-2 text-sm italic text-slate/80">{member.school}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
