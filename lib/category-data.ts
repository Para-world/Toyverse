export interface CategoryData {
  slug: string;
  title: string;
  description: string;
  bannerImage: string;
  subcategories: string[];
  skillTags: string[];
  ageRanges: string[];
}

export const categoryData: Record<string, CategoryData> = {
  "action-figures": {
    slug: "action-figures",
    title: "Superheroes & Action Figures",
    description: "Unleash the hero within! Explore our vast collection of action figures, from legendary superheroes to anime favorites.",
    bannerImage: "https://images.unsplash.com/photo-1566576912906-60034a605143?w=1600&q=80",
    subcategories: ["Marvel", "DC", "Anime", "Robots", "Battle Sets", "Collector Edition"],
    skillTags: ["Imagination", "Storytelling", "Social Play"],
    ageRanges: ["3-5", "6-8", "9-12", "13+"],
  },
  "soft-toys": {
    slug: "soft-toys",
    title: "Plush & Soft Toys",
    description: "Cuddly companions for every age. Find the perfect plush friend, from baby-safe soft toys to giant huggable bears.",
    bannerImage: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=1600&q=80",
    subcategories: ["Small Plush", "Medium Plush", "Jumbo Plush", "Baby-Safe", "Character Themed"],
    skillTags: ["Comfort", "Emotional Support", "Sensory"],
    ageRanges: ["0-2", "3-5", "6-8", "9-12"],
  },
  "educational": {
    slug: "educational",
    title: "STEM & Learning",
    description: "Ignite curiosity with our STEM and learning toys. Science kits, math games, and robotics to power the future minds.",
    bannerImage: "https://images.unsplash.com/photo-1596464716127-f9a8759fa39b?w=1600&q=80",
    subcategories: ["Science Kits", "Math Games", "Robot Kits", "DIY Circuits", "Teacher's Pick"],
    skillTags: ["STEM", "Problem Solving", "Critical Thinking", "Math Skills"],
    ageRanges: ["3-5", "6-8", "9-12", "13+"],
  },
  "cars-trucks": {
    slug: "cars-trucks",
    title: "Vehicles & RC Toys",
    description: "Start your engines! Race cars, construction trucks, and high-speed remote control vehicles for thrill-seekers.",
    bannerImage: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=1600&q=80", 
    subcategories: ["Cars", "Trucks", "RC Drones", "Racing Cars", "Construction"],
    skillTags: ["Coordination", "Spatial Awareness", "Tech Skills"],
    ageRanges: ["3-5", "6-8", "9-12", "13+"],
  },
  "outdoor": {
    slug: "outdoor",
    title: "Outdoor & Sports Play",
    description: "Get active with our outdoor and sports gear. From backyard games to ride-on toys, we have everything for fun in the sun.",
    bannerImage: "https://images.unsplash.com/photo-1520119253167-d71c26f04d0c?w=1600&q=80", // Better pool/outdoor image
    subcategories: ["Outdoor Games", "Water Toys", "Ride-on Toys", "Playground Essentials"],
    skillTags: ["Gross Motor Skills", "Physical Health", "Teamwork"],
    ageRanges: ["3-5", "6-8", "9-12", "13+"],
  },
  "baby": {
    slug: "baby",
    title: "Baby & Toddler Toys",
    description: "Safe, sensory-rich toys for the littlest ones. Designed to support early development milestones.",
    bannerImage: "https://images.unsplash.com/photo-1587654780291-39c940483719?w=1600&q=80",
    subcategories: ["Sensory Toys", "Rattles", "Push Walkers", "Teething Toys"],
    skillTags: ["Sensory", "Fine Motor Skills", "Discovery"],
    ageRanges: ["0-2"],
  },
  "puzzles": {
    slug: "puzzles",
    title: "Puzzles & Brain Games",
    description: "Challenge your mind with our collection of puzzles and strategy games. Fun for the whole family.",
    bannerImage: "https://images.unsplash.com/photo-1591991731833-b4807cf7ef94?w=1600&q=80",
    subcategories: ["Jigsaw Puzzles", "Brain Teasers", "Strategy Games", "Family Sets"],
    skillTags: ["Logic", "Patience", "Focus", "Memory"],
    ageRanges: ["3-5", "6-8", "9-12", "13+"],
  },
  "arts-crafts": {
    slug: "arts-crafts",
    title: "Art, Craft & DIY Kits",
    description: "Express yourself! Art supplies, craft kits, and DIY projects to unleash your inner artist.",
    bannerImage: "https://images.unsplash.com/photo-1517478174579-246e7f86f772?w=1600&q=80",
    subcategories: ["Art Kits", "Paint Sets", "Clay Modeling", "Slime Kits", "DIY Crafts"],
    skillTags: ["Creativity", "Fine Motor Skills", "Self Expression"],
    ageRanges: ["3-5", "6-8", "9-12", "13+"],
  },
};
