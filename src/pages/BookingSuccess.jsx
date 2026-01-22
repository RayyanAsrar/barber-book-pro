import { useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  CheckCircle,
  Calendar,
  Clock,
  User,
  Scissors,
  Phone,
  MapPin,
  Home,
  CalendarPlus,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Generate a random booking reference
const generateBookingRef = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "BB-";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  // Redirect to home if no booking data
  useEffect(() => {
    if (!bookingData) {
      navigate("/");
    }
  }, [bookingData, navigate]);

  if (!bookingData) {
    return null;
  }

  const bookingRef = generateBookingRef();

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container-main max-w-2xl">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-0 bg-primary/20 rounded-full blur-2xl scale-150"
            />
            <div className="relative bg-primary rounded-full p-6">
              <CheckCircle className="w-16 h-16 text-primary-foreground" />
            </div>
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-heading font-bold mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground">
            Your appointment has been successfully booked
          </p>
        </motion.div>

        {/* Booking Reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-secondary rounded-xl p-4 text-center mb-6"
        >
          <p className="text-sm text-muted-foreground mb-1">Booking Reference</p>
          <p className="text-2xl font-heading font-bold tracking-wider">{bookingRef}</p>
        </motion.div>

        {/* Booking Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border p-6 mb-6"
        >
          <h2 className="text-xl font-heading font-semibold mb-4">Booking Summary</h2>

          <div className="space-y-4">
            {/* Barber Info */}
            <div className="flex items-start gap-4 pb-4 border-b border-border">
              <img
                src={bookingData.barber.image}
                alt={bookingData.barber.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <p className="font-semibold">{bookingData.barber.name}</p>
                <p className="text-sm text-muted-foreground">{bookingData.barber.shopName}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{bookingData.barber.location}</span>
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg">
                  <Scissors className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Service</p>
                  <p className="font-medium">{bookingData.service.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-medium">{bookingData.service.duration} mins</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{bookingData.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{bookingData.time}</p>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">Customer Details</p>
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-muted-foreground" />
                <span>{bookingData.customer.name}</span>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{bookingData.customer.phone}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center pt-4 border-t border-border">
              <span className="text-lg font-semibold">Total Amount</span>
              <span className="text-2xl font-heading font-bold text-primary">
                Rs. {bookingData.service.price}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Important Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-warning/10 border border-warning/30 rounded-2xl p-6 mb-6"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-warning mb-2">Important Notes</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-warning">•</span>
                  <span>Please arrive <strong>5-10 minutes early</strong> to ensure your appointment starts on time</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-warning">•</span>
                  <span>Bring cash or your preferred payment method</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-warning">•</span>
                  <span>If you need to cancel or reschedule, please contact the barber at least 2 hours in advance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-warning">•</span>
                  <span>You will receive an SMS confirmation shortly</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-2xl border border-border p-4 mb-8"
        >
          <p className="text-sm text-muted-foreground text-center">
            Need to make changes? Contact the barber at{" "}
            <a href={`tel:${bookingData.barber.phone}`} className="text-primary font-medium hover:underline">
              {bookingData.barber.phone}
            </a>
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild variant="outline" size="lg">
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Go to Homepage
            </Link>
          </Button>
          <Button asChild size="lg">
            <Link to="/barbers">
              <CalendarPlus className="w-4 h-4 mr-2" />
              Book Another Appointment
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingSuccess;
