import { FlightLayer } from "@/components/motion/flight-layer";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { Notes } from "@/components/sections/notes";
import { Toolkit } from "@/components/sections/toolkit";
import { Work } from "@/components/sections/work";

export default function HomePage() {
  return (
    <FlightLayer>
      <Hero />
      <Journey />
      <Work />
      <Toolkit />
      <Notes />
      <Contact />
    </FlightLayer>
  );
}
