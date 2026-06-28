import type { SpaceEvent, SpaceEventType } from "@/types/space";

export const eventTypes: SpaceEventType[] = [
  "Meteor Shower",
  "Lunar Eclipse",
  "Solar Eclipse",
  "Planetary Opposition",
  "Spacecraft Mission"
];

export const spaceEvents: SpaceEvent[] = [
  {
    id: "evt-perseids-2026",
    title: "Perseid Meteor Shower Peak",
    date: "2026-08-12",
    type: "Meteor Shower",
    description:
      "A reliable annual meteor shower produced by debris from comet Swift-Tuttle. Best viewed after midnight under dark skies.",
    observationInterest: "High"
  },
  {
    id: "evt-solar-eclipse-2026",
    title: "Northern Hemisphere Solar Eclipse",
    date: "2026-08-12",
    type: "Solar Eclipse",
    description:
      "A notable solar eclipse with the strongest viewing path crossing high northern latitudes and parts of western Europe.",
    observationInterest: "Exceptional"
  },
  {
    id: "evt-lunar-eclipse-2026",
    title: "Late Summer Lunar Eclipse Window",
    date: "2026-08-28",
    type: "Lunar Eclipse",
    description:
      "An approximate lunar eclipse observing window. Visibility depends on geography, weather, and the Moon's position.",
    observationInterest: "Medium"
  },
  {
    id: "evt-jupiter-opposition-2027",
    title: "Jupiter Opposition Season",
    date: "2027-02-10",
    type: "Planetary Opposition",
    description:
      "Jupiter appears bright and rises near sunset around opposition, making it a strong target for binoculars and small telescopes.",
    observationInterest: "High"
  },
  {
    id: "evt-geminids-2027",
    title: "Geminid Meteor Shower Peak",
    date: "2027-12-14",
    type: "Meteor Shower",
    description:
      "One of the richest annual meteor showers, often producing bright meteors in cold December skies.",
    observationInterest: "High"
  },
  {
    id: "evt-europa-clipper-arrival",
    title: "Europa Clipper Jupiter Arrival",
    date: "2030-04-11",
    type: "Spacecraft Mission",
    description:
      "NASA's Europa Clipper mission is expected to begin detailed study of Jupiter's icy moon Europa after arriving in the Jovian system.",
    observationInterest: "Exceptional"
  }
];
