"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const scenes = [
  ["gate-hd.webp", "Main gate", "The main gate of Gwanak campus seen from the plaza in daylight"],
  ["lawn-hd.webp", "Campus lawn", "The giant white SNU bear on the lawn"],
  ["library-hd.webp", "Kwanjeong Library", "The long library building spans the plaza below"],
  ["engineering-hd.webp", "College of Engineering", "Engineering buildings on a wooded hillside"],
];

export function CampusGallery() {
  const [current, setCurrent] = useState(0);
  const [file, name, alt] = scenes[current];
  const step = (n: number) => setCurrent(i => (i + n + scenes.length) % scenes.length);
  return <figure className="campus-gallery" aria-label="In-game views">
    <img src={"/images/3nu/" + file} alt={alt} width="1536" height="1024" fetchPriority="high" />
    <figcaption>
      <span aria-live="polite"><b>0{current + 1} / 0{scenes.length}</b>{name}</span>
      <button onClick={() => step(-1)} aria-label="Previous scene"><ArrowLeft size={18}/></button>
      <button onClick={() => step(1)} aria-label="Next scene"><ArrowRight size={18}/></button>
    </figcaption>
  </figure>;
}

const tourScenes = {
  Daytime: [
    ["boarding.jpg", "Two characters boarding the campus bus", "Boarding the bus"],
    ["deck.jpg", "The Museum of Art seen from the upper deck", "Museum of Art"],
  ],
  "Winter night": [
    ["guide.jpg", "The guide shows a closer view of snowy Jahayeon Pond", "Jahayeon Pond"],
    ["return.jpg", "The bus returns to the illuminated campus gate", "Back at the main gate"],
  ],
};

export function TourScenes() {
  const [mode, setMode] = useState<keyof typeof tourScenes>("Daytime");
  return <div className="tour-scenes">
    <div className="campus-pair" aria-live="polite">
      {tourScenes[mode].map(([file, alt, caption]) =>
        <figure key={file}>
          <img src={"/images/3nu/" + file} alt={alt} />
          <figcaption>{caption}</figcaption>
        </figure>
      )}
    </div>
    <div role="group" aria-label="Tour scenery" className="tour-options">
      {(["Daytime", "Winter night"] as const).map(option =>
        <button key={option} aria-pressed={mode === option} onClick={() => setMode(option)}>{option}</button>
      )}
    </div>
  </div>;
}
