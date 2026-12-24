import { campusName } from "@/lib/projects";
import { CampusVisitors } from "./campus-visitors";
import type { ProjectEntry } from "@/lib/projects";
import { CampusGallery, TourScenes } from "./campus-gallery";
import { ArrowUpRight } from "lucide-react";

export function CampusStory({ project, next }: { project: ProjectEntry; next: ProjectEntry }) {
  return <main id="main" className="wrap project-detail campus-story">
    <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/projects">Projects</a> / 3NU</nav>
    <header className="campus-intro">
      <div>
        <p className="eyebrow">Independent project / {project.period}</p>
        <h1>3NU<span>.</span></h1>
        <h2>{campusName}</h2>
        <p>{project.summary}</p>
        <div className="campus-actions"><a className="button primary" href="https://3nu.vercel.app/" target="_blank" rel="noopener noreferrer">Explore 3NU <ArrowUpRight size={17}/></a>
          <a className="inline-link" href="https://github.com/ben020410/3nu" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16}/></a></div>
      </div>
      <CampusGallery/>
    </header>

    <section className="campus-section">
      <div>
        <p className="eyebrow">Recreating Gwanak campus</p>
        <h2>Exploring Gwanak from home</h2>
        <p>I wanted someone who had never been to Seoul to get a feel for the campus, from the hills behind the library to the steps outside the Student Center.</p>
        <p>I used OpenStreetMap data and university maps to place the buildings and connect the paths. Then I walked the routes in 3NU to check what a visitor would actually see.</p>
        <p>At the Student Center, for example, the first route ended at a blank corner. I moved the arrival point to the main doors at the top of the stairs, where you’d meet a friend.</p>
      </div>
      <figure className="campus-walk">
        <img src="/images/3nu/library-hd.webp" alt="Kwanjeong Library and the wooded hills behind the central library complex" />
        <img src="/images/3nu/63-new.jpg" alt="A visitor arriving at the main entrance to the Student Center in 3NU" />
        <figcaption>Kwanjeong Library and the Student Center entrance</figcaption>
      </figure>
    </section>

    <section className="campus-section campus-bus">
      <div>
        <p className="eyebrow">Guided tour</p>
        <h2>A seat on the top deck</h2>
        <p>If you’re visiting for the first time and don’t know where to start, you can hop on a double-decker bus. A guide introduces the places you pass along the way.</p>
        <p>Some landmarks are hard to see from the road. I added a second view at 19 stops so you can see what the guide is describing without leaving your seat.</p>
        <p>You can also change the season and time of day. Try the winter night view to see the lights on Jahayeon Pond.</p>
      </div>
      <TourScenes/>
    </section>

    <section className="campus-section">
      <div>
        <p className="eyebrow">Launch / 2026</p>
        <h2>What happened after launch?</h2>
        <p>Since November 16, 2026, 3NU has welcomed <strong><CampusVisitors/></strong> to the virtual campus.</p>
        <p>I also made short videos about campus life. In one, I asked people to guess the distance around campus before tracing the route in 3NU. That quiz drew <strong>8,106 views and 253 shares</strong> on Instagram without paid promotion.</p>
        <p className="campus-note">3NU counts each browser once. Instagram views are tracked separately.</p>
      </div>
      <div className="campus-pair">
        {(["tour", "quiz"] as const).map(key => <figure key={key}>
          <video controls playsInline preload="none" aria-label={key === "tour" ? "Campus tour in Korean" : "Campus distance quiz in Korean"} poster={"/images/3nu/"+key+".jpg"} src={"/materials/3nu/"+key+".mp4"}/>
          <figcaption>{key === "tour" ? "Campus tour" : "Distance quiz"} · Korean</figcaption>
        </figure>)}
      </div>
    </section>
    <aside className="campus-credit">
      <h2>Building 3NU</h2>
      <p>I designed and built 3NU as an independent, unofficial 3D explorer for SNU’s Gwanak campus. I used AI tools to help write code, make 3D assets and test routes. Babylon.js renders the campus in the browser. Cloudflare Durable Objects keep nearby players in sync over WebSockets, so visitors can explore together.</p>
    </aside>
    <div className="next-project"><div><span>NEXT PROJECT</span><strong>{next.title}</strong></div><a className="inline-link" href={"/projects/"+next.slug}>Explore project</a></div>
  </main>;
}
