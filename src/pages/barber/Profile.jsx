import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Save,
  X,
  Plus,
  MapPin,
  Phone,
  Mail,
  User,
  Briefcase,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// Mock initial data (would come from API in real app)
const initialData = {
  name: "Fahad Ahmed",
  shopName: "The Classic Cut",
  phone: "+92 300 1234567",
  email: "fahad@classiccut.pk",
  bio: "Professional barber with 8+ years of experience. Specializing in modern fades, classic cuts, and beard styling. Trained in the latest techniques from international grooming schools.",
  experience: 8,
  address: "Gulshan-e-Iqbal, Block 13-D",
  city: "Karachi",
  area: "Gulshan",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  specializations: ["Fade", "Beard Styling", "Hair Design", "Classic Cuts", "Hot Towel Shave"],
};

const availableSpecializations = [
  "Fade",
  "Beard Styling",
  "Hair Design",
  "Classic Cuts",
  "Hot Towel Shave",
  "Kids Haircut",
  "Hair Coloring",
  "Afro Styling",
  "Dreadlocks",
  "Braiding",
  "Shampoo & Conditioning",
  "Scalp Treatment",
];

const BarberProfile = () => {
  const { toast } = useToast();
  const fileInputRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(initialData.image);
  const [formData, setFormData] = useState({
    name: initialData.name,
    shopName: initialData.shopName,
    phone: initialData.phone,
    email: initialData.email,
    bio: initialData.bio,
    experience: initialData.experience,
    address: initialData.address,
    city: initialData.city,
    area: initialData.area,
    specializations: initialData.specializations,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSpecialization = (spec) => {
    setFormData((prev) => ({
      ...prev,
      specializations: prev.specializations.includes(spec)
        ? prev.specializations.filter((s) => s !== spec)
        : [...prev.specializations, spec],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });

    setIsSubmitting(false);
  };

  const handleCancel = () => {
    setFormData({
      name: initialData.name,
      shopName: initialData.shopName,
      phone: initialData.phone,
      email: initialData.email,
      bio: initialData.bio,
      experience: initialData.experience,
      address: initialData.address,
      city: initialData.city,
      area: initialData.area,
      specializations: initialData.specializations,
    });
    setImagePreview(initialData.image);
    toast({
      title: "Changes Discarded",
      description: "Your changes have been discarded.",
      variant: "destructive",
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-heading font-bold">Edit Profile</h1>
        <p className="text-muted-foreground mt-2">
          Update your personal information and preferences
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Picture Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h2 className="text-xl font-heading font-semibold mb-4">Profile Picture</h2>
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={imagePreview}
                alt="Profile"
                className="w-32 h-32 rounded-2xl object-cover border-4 border-border"
              />
              <button
                type="button"
                onClick={handleImageClick}
                className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground p-2 rounded-full hover:bg-primary/90 transition-colors"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
            <div>
              <p className="font-medium">Upload a new photo</p>
              <p className="text-sm text-muted-foreground mt-1">
                JPG, PNG or GIF. Max size 2MB.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={handleImageClick}
              >
                Choose File
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Personal Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h2 className="text-xl font-heading font-semibold mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Personal Information
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your full name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shopName">Shop/Business Name *</Label>
              <Input
                id="shopName"
                name="shopName"
                value={formData.shopName}
                onChange={handleInputChange}
                placeholder="Your shop name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+92 300 1234567"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience" className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Years of Experience
              </Label>
              <Input
                id="experience"
                name="experience"
                type="number"
                min="0"
                max="50"
                value={formData.experience}
                onChange={handleInputChange}
                placeholder="8"
              />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Label htmlFor="bio" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Bio / Description
            </Label>
            <Textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              placeholder="Tell customers about yourself, your experience, and what makes you unique..."
              rows={4}
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground text-right">
              {formData.bio.length}/500 characters
            </p>
          </div>
        </motion.div>

        {/* Location Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h2 className="text-xl font-heading font-semibold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Location Details
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-2">
              <Label htmlFor="address">Full Address *</Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Street address, block, building"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Karachi"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="area">Area / Neighborhood</Label>
              <Input
                id="area"
                name="area"
                value={formData.area}
                onChange={handleInputChange}
                placeholder="Gulshan, DHA, etc."
              />
            </div>
          </div>
        </motion.div>

        {/* Specializations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h2 className="text-xl font-heading font-semibold mb-4">Specializations</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Select the services you specialize in
          </p>
          <div className="flex flex-wrap gap-2">
            {availableSpecializations.map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => toggleSpecialization(spec)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  formData.specializations.includes(spec)
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {formData.specializations.includes(spec) && (
                  <span className="mr-1">✓</span>
                )}
                {spec}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-end"
        >
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="sm:w-auto"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="sm:w-auto"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </motion.div>
      </form>
    </div>
  );
};

export default BarberProfile;
