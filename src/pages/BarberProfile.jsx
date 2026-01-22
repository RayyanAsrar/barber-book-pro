import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Star,
  Clock,
  Phone,
  Mail,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Mock barber data
const mockBarber = {
  id: "1",
  name: "Fahad Ahmed",
  shopName: "The Classic Cut",
  location: "Gulshan-e-Iqbal, Block 13-D, Karachi",
  phone: "+92 300 1234567",
  email: "fahad@classiccut.pk",
  bio: "Professional barber with 8+ years of experience. Specializing in modern fades, classic cuts, and beard styling. Trained in the latest techniques from international grooming schools.",
  experience: 8,
  specializations: ["Fade", "Beard Styling", "Hair Design", "Classic Cuts", "Hot Towel Shave"],
  rating: 4.8,
  reviews: 124,
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  portfolio: [
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=300&h=300&fit=crop",
  ],
  services: [
    { id: "1", name: "Classic Haircut", price: 500, duration: 30 },
    { id: "2", name: "Fade Cut", price: 700, duration: 45 },
    { id: "3", name: "Beard Trim", price: 300, duration: 20 },
    { id: "4", name: "Haircut + Beard", price: 900, duration: 60 },
    { id: "5", name: "Premium Package", price: 1500, duration: 90 },
    { id: "6", name: "Hair Design", price: 1000, duration: 60 },
  ],
};

// Generate time slots
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 21; hour++) {
    const time = `${hour.toString().padStart(2, "0")}:00`;
    const isBooked = Math.random() > 0.7; // Random availability
    slots.push({ time, isBooked });
  }
  return slots;
};

const BarberProfile = () => {
  const { barberId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [timeSlots] = useState(generateTimeSlots());
  const [isBooking, setIsBooking] = useState(false);

  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const selectedServiceData = mockBarber.services.find(
    (s) => s.id === selectedService
  );

  const canBook =
    selectedService && selectedDate && selectedTime && customerDetails.name && customerDetails.phone;

  const handleConfirmBooking = async () => {
    if (!canBook) return;
    
    setIsBooking(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const bookingData = {
      barber: {
        id: mockBarber.id,
        name: mockBarber.name,
        shopName: mockBarber.shopName,
        location: mockBarber.location,
        phone: mockBarber.phone,
        image: mockBarber.image,
      },
      service: selectedServiceData,
      date: selectedDate.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      time: selectedTime,
      customer: {
        name: customerDetails.name,
        phone: customerDetails.phone,
        email: customerDetails.email,
        notes: customerDetails.notes,
      },
    };
    
    toast({
      title: "Booking Confirmed!",
      description: "Redirecting to confirmation page...",
    });
    
    navigate("/booking-success", { state: bookingData });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container-main">
        {/* Back Button */}
        <Link
          to="/barbers"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Barbers
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Profile Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="flex flex-col sm:flex-row gap-6">
                <img
                  src={mockBarber.image}
                  alt={mockBarber.name}
                  className="w-32 h-32 rounded-2xl object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h1 className="text-2xl font-heading font-bold">{mockBarber.name}</h1>
                      <p className="text-muted-foreground">{mockBarber.shopName}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-secondary px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      <span className="font-medium">{mockBarber.rating}</span>
                      <span className="text-muted-foreground text-sm">({mockBarber.reviews})</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mt-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{mockBarber.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <span>{mockBarber.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{mockBarber.experience} years experience</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-muted-foreground">{mockBarber.bio}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {mockBarber.specializations.map((spec) => (
                  <span
                    key={spec}
                    className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Portfolio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="text-xl font-heading font-semibold mb-4">Portfolio</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {mockBarber.portfolio.map((img, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-xl overflow-hidden hover:scale-105 transition-transform cursor-pointer"
                  >
                    <img
                      src={img}
                      alt={`Portfolio ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="text-xl font-heading font-semibold mb-4">Select a Service</h2>
              <div className="space-y-3">
                {mockBarber.services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left",
                      selectedService === service.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div>
                      <p className="font-medium">{service.name}</p>
                      <p className="text-sm text-muted-foreground">{service.duration} mins</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-heading font-semibold">Rs. {service.price}</span>
                      {selectedService === service.id && (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl border border-border p-6 sticky top-24"
            >
              <h2 className="text-xl font-heading font-semibold mb-6">Book Appointment</h2>

              {/* Calendar */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Select Date</h3>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-lg border"
                />
              </div>

              {/* Time Slots */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Select Time</h3>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => !slot.isBooked && setSelectedTime(slot.time)}
                      disabled={slot.isBooked}
                      className={cn(
                        "py-2 px-3 rounded-lg text-sm font-medium transition-all",
                        slot.isBooked
                          ? "bg-destructive/10 text-destructive cursor-not-allowed"
                          : selectedTime === slot.time
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary hover:bg-secondary/80"
                      )}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer Details */}
              <div className="space-y-4 mb-6">
                <h3 className="font-medium">Your Details</h3>
                <Input
                  placeholder="Full Name *"
                  value={customerDetails.name}
                  onChange={(e) =>
                    setCustomerDetails({ ...customerDetails, name: e.target.value })
                  }
                />
                <Input
                  placeholder="Phone Number *"
                  value={customerDetails.phone}
                  onChange={(e) =>
                    setCustomerDetails({ ...customerDetails, phone: e.target.value })
                  }
                />
                <Input
                  placeholder="Email (optional)"
                  type="email"
                  value={customerDetails.email}
                  onChange={(e) =>
                    setCustomerDetails({ ...customerDetails, email: e.target.value })
                  }
                />
                <Textarea
                  placeholder="Notes (optional)"
                  value={customerDetails.notes}
                  onChange={(e) =>
                    setCustomerDetails({ ...customerDetails, notes: e.target.value })
                  }
                  rows={3}
                />
              </div>

              {/* Summary */}
              {selectedServiceData && (
                <div className="bg-secondary rounded-xl p-4 mb-6">
                  <h3 className="font-medium mb-3">Booking Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service</span>
                      <span>{selectedServiceData.name}</span>
                    </div>
                    {selectedDate && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date</span>
                        <span>{selectedDate.toLocaleDateString()}</span>
                      </div>
                    )}
                    {selectedTime && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time</span>
                        <span>{selectedTime}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-border font-semibold">
                      <span>Total</span>
                      <span>Rs. {selectedServiceData.price}</span>
                    </div>
                  </div>
                </div>
              )}

              <Button 
                className="w-full" 
                size="lg" 
                disabled={!canBook || isBooking}
                onClick={handleConfirmBooking}
              >
                {isBooking ? "Confirming..." : "Confirm Booking"}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                You'll receive a confirmation via SMS
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarberProfile;
