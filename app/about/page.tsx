import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHero, CtaBand, H } from "@/components/ui";
import { values } from "@/lib/content";
import { seo } from "@/lib/cms";

export const generateMetadata = () => seo("/about", { title: "About Bizgrow Solutions | Business Growth Partner", description: "Bizgrow Solutions helps businesses identify their potential and transform opportunities into sustainable growth." });

const areas = [
  ["Business Development", "Business research, lead generation and partnership opportunities."],
  ["Marketing", "Campaign planning, promotions and customer acquisition."],
  ["Branding", "Brand identity, communication and positioning."],
  ["Digital Solutions", "Website development and digital infrastructure."],
  ["Sales Support", "Sales processes and business outreach."],
  ["Business Consulting", "Business requirements, planning and operational support."],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Business Solutions. Built Around Real Requirements." />
      <section className="section">
        <div className="container-x max-w-3xl space-y-4 text-lg text-muted">
          <p>BizGrow Solutions works with businesses across different stages and industries, helping them with their marketing, business development, branding and digital requirements.</p>
          <p>We bring together different business services under one roof, making it easier for businesses to find the right support without coordinating with multiple service providers.</p>
          <p>Our work is centred around understanding the requirement, defining the scope and delivering the agreed solutions.</p>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container-x">
          <H eyebrow="What We Do" title="We work across six key areas" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map(([n, d]) => <div key={n} className="card"><h3 className="text-lg font-semibold">{n}</h3><p className="mt-2 text-sm text-muted">{d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-x max-w-3xl">
          <H eyebrow="Our Work" title="Experience That Goes Beyond Promises." />
          <p className="text-lg text-muted">Our work reflects the projects, campaigns and initiatives we have been involved in.</p>
          <div className="card mt-6"><h3 className="text-xl">Previous Projects</h3><p className="mt-2 text-muted">Selected campaigns, brand promotions, business assignments and completed projects.</p></div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container-x max-w-3xl">
          <H eyebrow="How We Work" title="Understand → Plan → Execute → Review" />
          <p className="text-lg text-muted">Every assignment starts with understanding the actual requirement. We then agree on the scope, plan the work, execute it and review the deliverables.</p>
          <p className="mt-4 text-lg text-muted">No unnecessary complexity. Just clear communication and defined responsibilities.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card"><h3 className="text-2xl">Our Vision</h3><p className="mt-2 text-muted">To become a globally trusted business growth and development solutions partner.</p></div>
          <div className="card"><h3 className="text-2xl">Our Mission</h3><p className="mt-2 text-muted">To empower businesses with innovative strategies, meaningful connections and actionable solutions that create sustainable growth.</p></div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container-x">
          <H eyebrow="Core Values" title="What guides our work" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => <div key={v} className="card flex items-center gap-3"><Icon name="BadgeCheck" className="text-brand-text" /><span className="font-semibold text-navy">{v}</span></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-x max-w-3xl">
          <H eyebrow="A Note From The Founder" title="“Businesses don’t need more promises. They need people who understand the work and know how to get it done.”" />
          <div className="space-y-4 text-lg text-muted">
            <p>That is the thinking behind BizGrow Solutions.</p>
            <p>Too often, businesses have to deal with multiple agencies, different service providers and disconnected solutions just to get basic things moving. The process becomes complicated, while the actual business requirements take a back seat.</p>
            <p>BizGrow was created to bring a more practical approach to this.</p>
            <p>The focus is straightforward: understand what a business needs, identify the right way to address it and deliver work with clear responsibilities and expectations.</p>
            <p>We don’t claim to have a solution for everything. We believe in being clear about what we can do, how we can do it and what it takes to get the job done.</p>
            <p className="font-semibold text-navy">Less talking about what business growth should look like. More focus on the work that actually moves a business forward.</p>
            <p className="italic">Founder<br /><b className="not-italic text-navy">BizGrow Solutions</b></p>
          </div>
        </div>
      </section>
      <CtaBand title="Work With BizGrow" label="Start a Discussion" href="/contact" copy="Looking for support with a business requirement or planning something new? Tell us what you are working on. Let’s see how we can help. Because at the end of the day, good work should speak louder than good promises." />
      <p className="sr-only"><Link href="/contact">Contact</Link></p>
    </>
  );
}
