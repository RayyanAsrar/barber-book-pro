import { motion } from "framer-motion";
import {
  DollarSign,
  Users,
  Calendar,
  AlertTriangle,
  TrendingUp,
  Check,
  X,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";

// Mock data
const stats = [
  {
    label: "Total Earnings",
    value: "Rs. 45,000",
    change: "+12% from last month",
    icon: DollarSign,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Clients Served",
    value: "87",
    change: "This month",
    icon: Users,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    label: "Total Appointments",
    value: "156",
    change: "All time",
    icon: Calendar,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "No Shows",
    value: "5",
    change: "This month",
    icon: AlertTriangle,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
];

const todayAppointments = [
  {
    id: "1",
    time: "9:00 AM",
    customer: "Fahad Ahmed",
    phone: "+92 300 111111",
    service: "Fade Cut",
    status: "confirmed",
  },
  {
    id: "2",
    time: "9:30 AM",
    customer: "Ali Ahmed",
    phone: "+92 300 111111",
    service: "Beard Trim",
    status: "confirmed",
  },
  {
    id: "3",
    time: "11:00 AM",
    customer: "Anas Habib",
    phone: "+92 300 111111",
    service: "Premium Package",
    status: "pending",
  },
  {
    id: "4",
    time: "7:00 PM",
    customer: "Ayan Bro",
    phone: "+92 300 111111",
    service: "Classic Haircut",
    status: "pending",
  },
  {
    id: "5",
    time: "9:00 PM",
    customer: "Nabeel Jid",
    phone: "+92 300 111111",
    service: "Haircut + Beard",
    status: "confirmed",
  },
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

const BarberDashboard = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl md:text-3xl font-heading font-bold">
          Welcome Back, Rayyan!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your business today
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-2xl border border-border p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-2xl font-heading font-bold mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Today's Appointments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card rounded-2xl border border-border"
      >
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-semibold">Today's Appointments</h2>
            <p className="text-sm text-muted-foreground">{today}</p>
          </div>
          <Link
            to="/barber/appointments"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 font-medium text-muted-foreground">Time</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Customer</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Service</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {todayAppointments.map((apt) => (
                <tr key={apt.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                  <td className="p-4 font-medium">{apt.time}</td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium">{apt.customer}</p>
                      <p className="text-sm text-muted-foreground">{apt.phone}</p>
                    </div>
                  </td>
                  <td className="p-4">{apt.service}</td>
                  <td className="p-4">{getStatusBadge(apt.status)}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-success hover:text-success hover:bg-success/10">
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                        <X className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Contact Customer</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Cancel Appointment</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default BarberDashboard;
