import { Reveal } from "@/components/Reveal";
import { Banner, Crumb } from "@/components/blocks/Banner";
import { Section } from "@/components/blocks/Section";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/Photo";

export default function Blog() {
  return (
    <>
      <Banner crumb={<Crumb label="Blog / News" />} eyebrow="News & stories" title="News & Stories"
        text="The milestones we reach, the stories of change, and the resources we share to help end gender-based violence." />

      {/* Featured news: 16 Days of Activism launch */}
      <Section>
        <Reveal>
          <span className="text-xs font-bold tracking-[.1em] uppercase text-plum">News · 25 November 2026</span>
          <h2 className="text-[clamp(22px,5vw,32px)] text-forest mt-3 mb-4 max-w-3xl">
            Arise Strong Together joins the Samburu County launch of 16 Days of Activism
          </h2>
          <Photo
            src="/images/news-16days-1.jpg"
            alt="Community members marching through Kisima Town behind a 16 Days of Activism Against Gender-Based Violence banner"
            caption="Marching through Kisima Town behind the 16 Days of Activism banner on launch day."
            className="aspect-[16/10]"
          />
          <div className="prose max-w-3xl mt-7">
            <p>
              On 25 November 2026, our team joined the Samburu County Gender Sector Working Group to
              launch the 16 Days of Activism Against Gender-Based Violence. Running from 25 November to
              10 December, the global campaign calls on everyone to UNiTE to end violence against women
              and girls, under this year’s theme: <em>Ensure Justice, Protect Survivors, End Impunity.</em>
            </p>
            <p>
              The day began with a community march through Kisima Town, bringing survivors, partners and
              residents together in one of Samburu’s busiest public spaces. Walking side by side in the
              open is itself a statement, that gender-based violence is not a private shame to be hidden,
              but a community concern we face together.
            </p>
            <p>
              At the market, our team spoke directly with traders and shoppers about what support is
              available and how to reach it. Many people hear, for the first time, that free and
              confidential help exists close to home. Those conversations are where awareness turns into
              a phone number saved, a neighbour reached, a survivor who knows she is not alone.
            </p>
            <p>
              To close the launch, the group planted trees together, a small, living reminder that this
              work is about growth and renewal, not only response. We are grateful to the Samburu County
              Gender Sector Working Group and every partner who stood with us, and we carry this momentum
              through all 16 days and beyond.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mt-8 max-w-3xl">
            <Photo
              src="/images/news-16days-2.jpg"
              alt="A speaker addressing community members gathered at the market during the 16 Days launch"
              caption="Taking the message to the market, meeting people where they are."
              className="aspect-[4/3]"
            />
            <Photo
              src="/images/news-16days-3.jpg"
              alt="Team members and partners planting a tree seedling together to mark the launch"
              caption="Planting trees to mark the launch, a sign of growth and renewal."
              className="aspect-[4/3]"
            />
          </div>
        </Reveal>
      </Section>

      {/* Founder success story */}
      <Section variant="sage">
        <Reveal className="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center">
          <Photo src="/images/story.jpg" alt="Peris Njoroge, Founder of Arise Strong Together" className="aspect-[16/11]" />
          <div>
            <span className="text-xs font-bold tracking-[.1em] uppercase text-plum">Success Story</span>
            <h2 className="text-[clamp(22px,5vw,30px)] text-forest my-3">Turning Pain into Purpose: Our Founder’s Story</h2>
            <p className="text-muted mb-5">Arise Strong Together was born from one woman’s journey through gender-based violence. Our founder, Peris Njoroge, turned her own survival and healing into a mission, so that no one in Samburu has to walk that path alone. Today, that conviction shapes everything we do, from free psychosocial support to economic empowerment.</p>
            <Button to="/about">Read the full story</Button>
          </div>
        </Reveal>
        <p className="text-center mt-12 text-muted">More stories and updates are on the way.</p>
      </Section>
    </>
  );
}
