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
        <h2>A walk around Seoul National University</h2>
        <p>{project.summary}</p>
        <a className="button primary" href="https://3nu.vercel.app/" target="_blank" rel="noopener noreferrer">Visit 3NU <ArrowUpRight size={17}/></a>
      </div>
      <CampusGallery/>
    </header>

    <section className="campus-section">
      <div>
        <p className="eyebrow">Recreating Gwanak campus</p>
        <h2>What does it feel like to walk around SNU?</h2>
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
        <p>Between November 16 and December 18, people started exploring on <strong>154 of 305 visits</strong>. Those visits averaged <strong>3 minutes and 30 seconds</strong> of activity after entry.</p>
        <p>I also made short videos about campus life. In one, I asked people to guess the distance around campus before tracing the route in 3NU. That quiz drew <strong>8,106 views and 253 shares</strong> on Instagram without paid promotion.</p>
        <p className="campus-note">The site counts a new visit after 30 minutes of inactivity. Instagram views are counted separately.</p>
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
      <p>I designed, built and ran 3NU as an independent, unofficial campus guide. I used AI tools to help write code, make 3D assets and test routes. Babylon.js renders the campus in the browser. A Node.js server keeps nearby players in sync over WebSocket, so visitors can explore together.</p>
    </aside>
    <div className="next-project"><div><span>NEXT PROJECT</span><strong>{next.title}</strong></div><a className="inline-link" href={"/projects/"+next.slug}>Explore project</a></div>
  </main>;
}
