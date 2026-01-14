import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Calendar, MoreVertical, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data
const allAppointments = [
  {
    id: "1",
    date: "8 Jan",
    time: "9:00 AM",
    customer: "Fahad Ahmed",
    phone: "+92 301 1111",
    service: "Fade Cut",
    price: 700,
    status: "confirmed",
  },
  {
    id: "2",
    date: "8 Jan",
    time: "11:00 AM",
    customer: "Rayyan Asrar",
    phone: "+92 465 7846",
    service: "Premium Pack",
    price: 700,
    status: "pending",
  },
  {
    id: "3",
    date: "8 Jan",
    time: "9:00 AM",
    customer: "Ali Abbas",
    phone: "+92 534 567",
    service: "Classic Cut",
    price: 1000,
    status: "completed",
  },
  {
    id: "4",
    date: "8 Jan",
    time: "9:00 AM",
    customer: "Fahad Ahmed",
    phone: "+92 301 1111",
    service: "Fade Cut",
    price: 700,
    status: "cancelled",
  },
  {
    id: "5",
    date: "8 Jan",
    time: "9:00 AM",
    customer: "Fahad Ahmed",
    phone: "+92 301 1111",
    service: "Fade Cut",
    price: 700,
    status: "confirmed",
  },
  {
    id: "6",
    date: "9 Jan",
    time: "10:00 AM",
    customer: "Bilal Khan",
    phone: "+92 333 4567",
    service: "Beard Trim",
    price: 500,
    status: "completed",
  },
  {
    id: "7",
    date: "9 Jan",
    time: "2:00 PM",
    customer: "Ahmed Ali",
    phone: "+92 321 8765",
    service: "Hair Design",
    price: 1200,
    status: "noshow",
  },
];

const statusOptions = [
  { value: "all", label: "All Status" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "noshow", label: "No Show" },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "confirmed":
      return <span className="status-badge status-confirmed">Confirmed</span>;
    case "pending":
      return <span className="status-badge status-pending">Pending</span>;
    case "completed":
      return <span className="status-badge status-completed">Completed</span>;
    case "cancelled":
      return <span className="status-badge status-cancelled">Cancelled</span>;
    default:
      return <span className="status-badge status-noshow">No Show</span>;
  }
};

const BarberAppointments = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredAppointments = allAppointments.filter((apt) => {
    const matchesSearch =
      apt.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.service.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl md:text-3xl font-heading font-bold">Appointments</h1>
        <p className="text-muted-foreground">View and manage all your appointments</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by customer name or service"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48 h-12">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" className="h-12 gap-2">
          <Calendar className="w-4 h-4" />
          Date Range
        </Button>
      </motion.div>

      {/* Appointments Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-2xl border border-border overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">Date & Time</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Customer</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Service</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Price</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((apt, index) => (
                <motion.tr
                  key={apt.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors"
                >
                  <td className="p-4">
                    <div>
                      <p className="font-medium">{apt.date}</p>
                      <p className="text-sm text-muted-foreground">{apt.time}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium">{apt.customer}</p>
                      <p className="text-sm text-muted-foreground">{apt.phone}</p>
                    </div>
                  </td>
                  <td className="p-4">{apt.service}</td>
                  <td className="p-4 font-medium">Rs. {apt.price}</td>
                  <td className="p-4">{getStatusBadge(apt.status)}</td>
                  <td className="p-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost" className="h-8 w-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Update Status</DropdownMenuItem>
                        <DropdownMenuItem>Contact Customer</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Cancel Appointment
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-heading font-semibold mb-2">No appointments found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default BarberAppointments;
