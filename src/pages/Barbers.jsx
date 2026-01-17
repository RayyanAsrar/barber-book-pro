import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, MapPin, Star, Scissors, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock barber data
const mockBarbers = [
  {
    id: "1",
    name: "Fahad Ahmed",
    shopName: "The Classic Cut",
    location: "Gulshan-e-Iqbal, Karachi",
    city: "Karachi",
    startingPrice: 500,
    experience: 8,
    specializations: ["Fade", "Beard Styling", "Hair Design"],
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    name: "Ali Hassan",
    shopName: "Urban Styles",
    location: "DHA Phase 5, Lahore",
    city: "Lahore",
    startingPrice: 700,
    experience: 12,
    specializations: ["Classic Cuts", "Shaving", "Hair Color"],
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    name: "Rayyan Asrar",
    shopName: "Premium Barbers",
    location: "F-7 Markaz, Islamabad",
    city: "Islamabad",
    startingPrice: 800,
    experience: 6,
    specializations: ["Modern Styles", "Fade", "Beard Trim"],
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
  {
    id: "4",
    name: "Anas Khan",
    shopName: "Sharp Edge Studio",
    location: "Clifton, Karachi",
    city: "Karachi",
    startingPrice: 600,
    experience: 5,
    specializations: ["Skin Fade", "Line Up", "Hot Towel Shave"],
    rating: 4.6,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
  },
  {
    id: "5",
    name: "Bilal Ahmed",
    shopName: "Gentleman's Grooming",
    location: "Johar Town, Lahore",
    city: "Lahore",
    startingPrice: 550,
    experience: 10,
    specializations: ["Executive Cuts", "Beard Design", "Hair Treatment"],
    rating: 4.9,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
  {
    id: "6",
    name: "Usman Ali",
    shopName: "The Fade House",
    location: "Blue Area, Islamabad",
    city: "Islamabad",
    startingPrice: 750,
    experience: 7,
    specializations: ["Taper Fade", "Mohawk", "Kids Cut"],
    rating: 4.5,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop",
  },
];

const cities = ["All Cities", "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad"];
const sortOptions = [
  { value: "relevance", label: "Relevance" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "experience", label: "Most Experienced" },
  { value: "rating", label: "Highest Rated" },
];

const BarbersPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [sortBy, setSortBy] = useState("relevance");

  const filteredBarbers = mockBarbers
    .filter((barber) => {
      const matchesSearch =
        barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        barber.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        barber.specializations.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesCity =
        selectedCity === "All Cities" || barber.city === selectedCity;
      return matchesSearch && matchesCity;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.startingPrice - b.startingPrice;
        case "price-high":
          return b.startingPrice - a.startingPrice;
        case "experience":
          return b.experience - a.experience;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Find Your Perfect Barber
            </h1>
            <p className="text-primary-foreground/70">
              Browse skilled barbers in your city and book your next appointment
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-6 bg-card border-b border-border sticky top-16 md:top-20 z-40">
        <div className="container-main">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, shop, or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* City Filter */}
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full md:w-48 h-12">
                <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48 h-12">
                <SlidersHorizontal className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Barber Grid */}
      <section className="py-12">
        <div className="container-main">
          <p className="text-muted-foreground mb-6">
            Showing {filteredBarbers.length} barbers
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBarbers.map((barber, index) => (
              <motion.div
                key={barber.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/barber/${barber.id}`}
                  className="block bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all group"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={barber.image}
                      alt={barber.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      <span className="font-medium text-sm">{barber.rating}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-heading font-semibold text-lg group-hover:text-primary transition-colors">
                          {barber.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">{barber.shopName}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                      <MapPin className="w-4 h-4" />
                      <span>{barber.location}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {barber.specializations.slice(0, 3).map((spec) => (
                        <span
                          key={spec}
                          className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <p className="text-xs text-muted-foreground">Starting from</p>
                        <p className="font-heading font-semibold">Rs. {barber.startingPrice}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Experience</p>
                        <p className="font-medium">{barber.experience} years</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredBarbers.length === 0 && (
            <div className="text-center py-16">
              <Scissors className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-heading font-semibold mb-2">No barbers found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BarbersPage;
