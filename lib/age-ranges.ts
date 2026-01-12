export interface AgeRange {
  slug: string;
  title: string;
  description: string;
  image: string;
  skills: {
    icon: string;
    name: string;
  }[];
  tips: string[];
}

export const ageRanges: AgeRange[] = [
  {
    slug: "0-2-years",
    title: "0-2 Years (Babies & Toddlers)",
    description: "Soft toys, sensory toys, rattles, and safe no-battery toys for early development.",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80",
    skills: [
      { icon: "👀", name: "Sensory" },
      { icon: "🤲", name: "Motor Skills" },
      { icon: "🧠", name: "Cognitive" },
    ],
    tips: [
      "Look for high-contrast patterns to stimulate vision.",
      "Choose toys with different textures for tactile exploration.",
      "Ensure toys are large enough to prevent choking hazards.",
    ],
  },
  {
    slug: "3-5-years",
    title: "3-5 Years (Early Learners)",
    description: "Creative toys, art kits, small puzzles, vehicles, and pretend play sets.",
    image: "https://images.unsplash.com/photo-1587654780291-39c940483719?w=800&q=80",
    skills: [
      { icon: "🎨", name: "Creativity" },
      { icon: "🗣️", name: "Language" },
      { icon: "🤝", name: "Social" },
    ],
    tips: [
      "Encourage imaginative play with dolls, action figures, and dress-up.",
      "Introduce simple puzzles and building blocks to develop problem-solving.",
      "Art supplies help improve fine motor skills and self-expression.",
    ],
  },
  {
    slug: "6-8-years",
    title: "6-8 Years (Young Kids)",
    description: "STEM toys, advanced puzzles, robots, and complex construction sets.",
    image: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=800&q=80",
    skills: [
      { icon: "🔬", name: "STEM" },
      { icon: "🧩", name: "Logic" },
      { icon: "🏗️", name: "Engineering" },
    ],
    tips: [
      "Support their interests with themed sets (space, dinosaurs, etc.).",
      "Board games teach strategy, patience, and sportsmanship.",
      "Science kits and construction sets foster curiosity and critical thinking.",
    ],
  },
  {
    slug: "9-12-years",
    title: "9-12 Years (Tweens)",
    description: "Robotics, coding kits, advanced strategy games, and model building.",
    image: "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?w=800&q=80",
    skills: [
      { icon: "💻", name: "Tech" },
      { icon: "🎯", name: "Strategy" },
      { icon: "🤝", name: "Teamwork" },
    ],
    tips: [
      "Challenge them with complex building projects and coding toys.",
      "Strategy games and cooperative board games are great for social development.",
      "Encourage hobbies like model building or advanced crafting.",
    ],
  },
  {
    slug: "13-plus-years",
    title: "13+ Years (Teens & Adults)",
    description: "Collectibles, mind games, high-tech gadgets, and hobby-grade kits.",
    image: "https://images.unsplash.com/photo-1611371805429-840ca05e2b92?w=800&q=80",
    skills: [
      { icon: "🏆", name: "Mastery" },
      { icon: "🎨", name: "Artistry" },
      { icon: "🧘", name: "Focus" },
    ],
    tips: [
      "Look for high-quality collectibles and display pieces.",
      "Complex strategy games and puzzles provide mental stimulation.",
      "Hobby-grade RC cars or drones offer exciting outdoor activity.",
    ],
  },
];
