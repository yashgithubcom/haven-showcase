import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import interiorBedroom from "@/assets/interior-bedroom.jpg";
import interiorKitchen from "@/assets/interior-kitchen.jpg";
import amenities from "@/assets/amenities.jpg";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  location: string;
  status: "Ongoing" | "Completed" | "Upcoming";
  image: string;
  description: string;
  highlights: string[];
  flatTypes: string[];
  priceRange: string;
  carpetArea: string;
  possession: string;
  totalUnits: number;
  floors: number;
  gallery: {
    category: string;
    images: { src: string; alt: string }[];
  }[];
  facilities: {
    name: string;
    icon: string;
    distance: string;
    time: string;
  }[];
  specs: {
    label: string;
    value: string;
  }[];
  coordinates: { lat: number; lng: number };
}

export const projects: Project[] = [
  {
    id: "azure-heights",
    name: "Azure Heights",
    tagline: "Elevated Living, Redefined",
    location: "Bandra West, Mumbai",
    status: "Ongoing",
    image: project1,
    description:
      "Azure Heights is a landmark residential tower offering panoramic city and sea views. Designed by internationally acclaimed architects, this 45-storey masterpiece features spacious 2 & 3 BHK residences with world-class amenities and meticulous attention to detail.",
    highlights: [
      "45-Storey Iconic Tower",
      "Sea-Facing Residences",
      "Italian Marble Flooring",
      "Smart Home Automation",
      "Private Terrace Gardens",
      "24/7 Concierge Service",
    ],
    flatTypes: ["2 BHK", "3 BHK"],
    priceRange: "₹2.5 Cr - ₹5.8 Cr",
    carpetArea: "850 - 1,650 sq.ft.",
    possession: "December 2027",
    totalUnits: 320,
    floors: 45,
    gallery: [
      {
        category: "Exterior",
        images: [
          { src: project1, alt: "Azure Heights Exterior View" },
          { src: project3, alt: "Azure Heights Aerial View" },
        ],
      },
      {
        category: "Interior",
        images: [
          { src: interiorLiving, alt: "Luxury Living Room" },
          { src: interiorBedroom, alt: "Master Bedroom" },
          { src: interiorKitchen, alt: "Modern Kitchen" },
        ],
      },
      {
        category: "Amenities",
        images: [
          { src: amenities, alt: "World-Class Amenities" },
          { src: project2, alt: "Landscaped Gardens" },
        ],
      },
    ],
    facilities: [
      { name: "City International School", icon: "school", distance: "1.2 km", time: "4 min" },
      { name: "Lilavati Hospital", icon: "hospital", distance: "2.5 km", time: "8 min" },
      { name: "D-Mart Superstore", icon: "store", distance: "0.8 km", time: "3 min" },
      { name: "Phoenix Mall", icon: "mall", distance: "3.1 km", time: "10 min" },
      { name: "Bandra Station", icon: "train", distance: "1.5 km", time: "5 min" },
    ],
    specs: [
      { label: "Structure", value: "RCC Framed Structure" },
      { label: "Flooring", value: "Italian Marble (Living), Vitrified Tiles (Bedrooms)" },
      { label: "Kitchen", value: "Granite Platform with Stainless Steel Sink" },
      { label: "Doors", value: "Flush Doors with Laminate Finish" },
      { label: "Windows", value: "UPVC Windows with Toughened Glass" },
      { label: "Electrical", value: "Concealed Copper Wiring, Modular Switches" },
      { label: "Bathroom", value: "Anti-skid Tiles, Premium CP Fittings (Jaquar/Kohler)" },
      { label: "Paint", value: "Asian Paints Royale Emulsion" },
    ],
    coordinates: { lat: 19.0544, lng: 72.8406 },
  },
  {
    id: "emerald-gardens",
    name: "Emerald Gardens",
    tagline: "Where Nature Meets Luxury",
    location: "Whitefield, Bangalore",
    status: "Ongoing",
    image: project2,
    description:
      "Emerald Gardens is a sprawling 12-acre residential township with lush green landscapes, a central park, and resort-style living. Featuring thoughtfully designed 2 & 3 BHK apartments with modern amenities, this project redefines suburban luxury.",
    highlights: [
      "12-Acre Green Township",
      "Central Landscaped Park",
      "Olympic-Size Swimming Pool",
      "Rooftop Infinity Pool",
      "EV Charging Stations",
      "Rainwater Harvesting",
    ],
    flatTypes: ["2 BHK", "3 BHK"],
    priceRange: "₹1.2 Cr - ₹2.8 Cr",
    carpetArea: "950 - 1,800 sq.ft.",
    possession: "March 2026",
    totalUnits: 540,
    floors: 22,
    gallery: [
      {
        category: "Exterior",
        images: [
          { src: project2, alt: "Emerald Gardens Township" },
          { src: project1, alt: "Tower View" },
        ],
      },
      {
        category: "Interior",
        images: [
          { src: interiorLiving, alt: "Spacious Living Area" },
          { src: interiorBedroom, alt: "Elegant Bedroom" },
          { src: interiorKitchen, alt: "Modular Kitchen" },
        ],
      },
      {
        category: "Amenities",
        images: [
          { src: amenities, alt: "Premium Amenities" },
        ],
      },
    ],
    facilities: [
      { name: "DPS International", icon: "school", distance: "0.9 km", time: "3 min" },
      { name: "Manipal Hospital", icon: "hospital", distance: "1.8 km", time: "6 min" },
      { name: "Reliance Fresh", icon: "store", distance: "0.5 km", time: "2 min" },
      { name: "Forum Mall", icon: "mall", distance: "2.2 km", time: "7 min" },
      { name: "Whitefield Metro", icon: "train", distance: "1.0 km", time: "4 min" },
    ],
    specs: [
      { label: "Structure", value: "RCC Framed Structure" },
      { label: "Flooring", value: "Vitrified Tiles (Living & Bedrooms)" },
      { label: "Kitchen", value: "Granite Platform with Modular Cabinets" },
      { label: "Doors", value: "Teak Wood Frame with Flush Doors" },
      { label: "Windows", value: "Powder Coated Aluminium Windows" },
      { label: "Electrical", value: "Concealed Wiring, MCB Distribution" },
      { label: "Bathroom", value: "Ceramic Tiles, Hindware/Parryware CP Fittings" },
      { label: "Paint", value: "Berger Weather Coat Exterior, Silk Interior" },
    ],
    coordinates: { lat: 12.9698, lng: 77.7500 },
  },
  {
    id: "skyline-residences",
    name: "Skyline Residences",
    tagline: "Touch the Sky, Feel at Home",
    location: "Worli, Mumbai",
    status: "Completed",
    image: project3,
    description:
      "Skyline Residences is an ultra-luxury twin-tower project in the heart of Mumbai's most prestigious address. Offering breathtaking 360-degree views of the Arabian Sea and city skyline, these residences set a new benchmark in opulent living.",
    highlights: [
      "Twin Tower Design",
      "360° Sea & City Views",
      "Private Elevator Lobby",
      "Imported Marble & Fixtures",
      "Sky Lounge & Helipad",
      "Premium Security Systems",
    ],
    flatTypes: ["3 BHK", "4 BHK"],
    priceRange: "₹5.5 Cr - ₹12 Cr",
    carpetArea: "1,450 - 3,200 sq.ft.",
    possession: "Ready to Move",
    totalUnits: 180,
    floors: 55,
    gallery: [
      {
        category: "Exterior",
        images: [
          { src: project3, alt: "Skyline Residences Twin Towers" },
          { src: project1, alt: "Evening View" },
        ],
      },
      {
        category: "Interior",
        images: [
          { src: interiorLiving, alt: "Grand Living Room" },
          { src: interiorBedroom, alt: "Premium Bedroom" },
          { src: interiorKitchen, alt: "Designer Kitchen" },
        ],
      },
      {
        category: "Amenities",
        images: [
          { src: amenities, alt: "Exclusive Amenities" },
          { src: project2, alt: "Pool & Gardens" },
        ],
      },
    ],
    facilities: [
      { name: "Cathedral School", icon: "school", distance: "2.0 km", time: "7 min" },
      { name: "Breach Candy Hospital", icon: "hospital", distance: "3.5 km", time: "12 min" },
      { name: "Nature's Basket", icon: "store", distance: "0.6 km", time: "2 min" },
      { name: "Palladium Mall", icon: "mall", distance: "1.8 km", time: "6 min" },
      { name: "Lower Parel Station", icon: "train", distance: "1.2 km", time: "4 min" },
    ],
    specs: [
      { label: "Structure", value: "RCC with Seismic Zone V Compliance" },
      { label: "Flooring", value: "Imported Italian Marble Throughout" },
      { label: "Kitchen", value: "Imported Stone Countertops, Miele Appliances" },
      { label: "Doors", value: "Veneer Finish with Premium Hardware" },
      { label: "Windows", value: "Double Glazed UPVC with Acoustic Insulation" },
      { label: "Electrical", value: "VRV/VRF Air Conditioning, Home Automation" },
      { label: "Bathroom", value: "Imported Marble, Grohe/Duravit Fittings" },
      { label: "Paint", value: "Asian Paints Ultima Protek Exterior" },
    ],
    coordinates: { lat: 19.0176, lng: 72.8151 },
  },
];
