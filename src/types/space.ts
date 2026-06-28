export type SpaceObjectType =
  | "Planet"
  | "Star"
  | "Galaxy"
  | "Nebula"
  | "Moon"
  | "Black Hole"
  | "Exoplanet";

export type SpaceEventType =
  | "Meteor Shower"
  | "Lunar Eclipse"
  | "Solar Eclipse"
  | "Planetary Opposition"
  | "Spacecraft Mission";

export interface ObjectMetrics {
  distanceLy?: number;
  diameterKm?: number;
  massEarth?: number;
  temperatureK?: number;
}

export interface SpaceObject {
  id: string;
  slug: string;
  name: string;
  type: SpaceObjectType;
  shortDescription: string;
  description: string;
  distanceFromEarth: string;
  diameter: string;
  mass: string;
  temperature: string;
  discoveryYear: string;
  constellation: string;
  color: string;
  whyItMatters: string;
  quickFacts: string[];
  metrics: ObjectMetrics;
}

export interface SpaceEvent {
  id: string;
  title: string;
  date: string;
  type: SpaceEventType;
  description: string;
  observationInterest: "Low" | "Medium" | "High" | "Exceptional";
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}
