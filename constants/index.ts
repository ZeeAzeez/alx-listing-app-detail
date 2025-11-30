// constants/index.ts

import { PropertyProps } from "@/interfaces/index";

export const CITIES = ["Lagos", "Abuja", "Port Harcourt", "Kano"];

export const PROPERTY_TYPES = ["Apartment", "Bungalow", "Villa", "Shared Room"];

export const DUMMY_LISTINGS = [
  {
    id: "1",
    title: "Cozy Apartment in Lagos",
    location: "Lagos, Nigeria",
    pricePerNight: 120,
    imageUrl: "/assets/listing1.jpg",
    type: "Apartment",
  },
  {
    id: "2",
    title: "Modern Villa with Pool",
    location: "Abuja, Nigeria",
    pricePerNight: 250,
    imageUrl: "/assets/listing2.jpg",
    type: "Villa",
  },
];

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Luxury Beach House",
    rating: 4.8,
    address: {
      street: "15 Ocean Drive",
      city: "Lagos",
      state: "Lagos State",
      country: "Nigeria",
    },
    image: "/assets/property1.jpg",
    description:
      "Experience luxury living at its finest in this stunning beachfront property. This spacious beach house offers breathtaking ocean views, modern amenities, and direct access to pristine sandy beaches. Perfect for families or groups looking for an unforgettable getaway. The property features high-end finishes, a fully equipped kitchen, and expansive outdoor living spaces.",
    category: ["Beachfront", "Luxury", "Family-friendly", "Pet-friendly"],
    price: 350,
    offers: [
      "Free WiFi",
      "Air Conditioning",
      "Swimming Pool",
      "Beach Access",
      "Parking",
      "Kitchen",
      "TV",
      "Washer & Dryer",
      "BBQ Grill",
      "Gym",
    ],
    reviews: [
      {
        name: "Sarah Johnson",
        avatar: "/assets/avatar1.jpg",
        rating: 5,
        comment:
          "Absolutely incredible stay! The house exceeded all expectations. The view was stunning and the amenities were top-notch. Would definitely come back!",
        date: "2024-11-15",
      },
      {
        name: "Michael Chen",
        avatar: "/assets/avatar2.jpg",
        rating: 4.5,
        comment:
          "Great property with amazing facilities. The beach access was a huge plus. Only minor issue was the WiFi speed, but everything else was perfect.",
        date: "2024-11-10",
      },
      {
        name: "Emily Rodriguez",
        avatar: "/assets/avatar3.jpg",
        rating: 5,
        comment:
          "Perfect vacation spot! The house was clean, spacious, and beautifully decorated. The host was very responsive and helpful. Highly recommend!",
        date: "2024-11-05",
      },
    ],
  },
  {
    name: "Modern City Apartment",
    rating: 4.5,
    address: {
      street: "42 Victoria Island",
      city: "Abuja",
      state: "FCT",
      country: "Nigeria",
    },
    image: "/assets/property2.jpg",
    description:
      "A contemporary apartment in the heart of the city, perfect for business travelers or tourists. This stylish space combines modern design with comfort, featuring floor-to-ceiling windows that flood the space with natural light. Located in a vibrant neighborhood with easy access to restaurants, shops, and entertainment.",
    category: ["City Center", "Modern", "Business-friendly"],
    price: 180,
    offers: [
      "Free WiFi",
      "Air Conditioning",
      "Workspace",
      "Parking",
      "Kitchen",
      "TV",
      "Elevator",
      "Security",
    ],
    reviews: [
      {
        name: "David Williams",
        avatar: "/assets/avatar4.jpg",
        rating: 4,
        comment:
          "Great location and modern amenities. Perfect for my business trip. The workspace was very functional.",
        date: "2024-11-12",
      },
      {
        name: "Amina Bello",
        avatar: "/assets/avatar5.jpg",
        rating: 5,
        comment:
          "Loved everything about this apartment! So clean and stylish. The neighborhood is fantastic with great restaurants nearby.",
        date: "2024-11-08",
      },
    ],
  },
  {
    name: "Cozy Mountain Retreat",
    rating: 4.9,
    address: {
      street: "8 Hillside Avenue",
      city: "Port Harcourt",
      state: "Rivers State",
      country: "Nigeria",
    },
    image: "/assets/property3.jpg",
    description:
      "Escape to nature in this charming mountain retreat. Surrounded by lush greenery and offering panoramic mountain views, this property is ideal for those seeking peace and tranquility. Features include a cozy fireplace, large deck for outdoor dining, and hiking trails right at your doorstep.",
    category: ["Mountain", "Nature", "Romantic", "Quiet"],
    price: 220,
    offers: [
      "Free WiFi",
      "Heating",
      "Fireplace",
      "Mountain View",
      "Hiking Trails",
      "Kitchen",
      "Outdoor Seating",
      "BBQ Grill",
    ],
    reviews: [
      {
        name: "James Anderson",
        avatar: "/assets/avatar6.jpg",
        rating: 5,
        comment:
          "The perfect escape from city life. The views are absolutely breathtaking and the house is so cozy and comfortable.",
        date: "2024-11-14",
      },
      {
        name: "Grace Okafor",
        avatar: "/assets/avatar7.jpg",
        rating: 4.8,
        comment:
          "Amazing retreat! Very peaceful and relaxing. The fireplace was perfect for chilly evenings. Highly recommend for a romantic getaway.",
        date: "2024-11-06",
      },
    ],
  },
];

