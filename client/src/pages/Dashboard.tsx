import { useState } from "react";
import DashboardHeader from "@/components/DashboardHeader";
import StatsCard from "@/components/StatsCard";
import TrendsChart from "@/components/TrendsChart";
import CategoryBreakdownChart from "@/components/CategoryBreakdownChart";
import RecentCallsTable from "@/components/RecentCallsTable";
import AlertFeedSidebar, { type Alert } from "@/components/AlertFeedSidebar";
import EmergencyAlertModal from "@/components/EmergencyAlertModal";
import { Phone, AlertTriangle, TrendingUp } from "lucide-react";

//todo: remove mock functionality
const mockAlerts: Alert[] = [
  { 
    id: '1', 
    timestamp: '2:45 PM', 
    severity: 5, 
    village: 'Dharampur', 
    category: 'Maternal',
    phoneNumber: '+91 98765 43210',
    villageName: 'Dharampur',
    severityLevel: 5,
    emergencyReason: 'Heavy bleeding reported after childbirth, requires immediate medical attention'
  },
  { 
    id: '2', 
    timestamp: '2:30 PM', 
    severity: 4, 
    village: 'Khanpur', 
    category: 'Infant',
    phoneNumber: '+91 98765 43211',
    villageName: 'Khanpur',
    severityLevel: 4,
    emergencyReason: 'High fever in infant, unresponsive to home remedies'
  },
  { 
    id: '3', 
    timestamp: '1:15 PM', 
    severity: 4, 
    village: 'Rampur', 
    category: 'Maternal',
    phoneNumber: '+91 98765 43212',
    villageName: 'Rampur',
    severityLevel: 4,
    emergencyReason: 'Severe abdominal pain during pregnancy'
  },
];

//todo: remove mock functionality
const mockCallData = [
  { id: '1', time: '2:45 PM', category: 'Maternal', severity: 5, status: 'Pending' },
  { id: '2', time: '2:30 PM', category: 'Infant', severity: 4, status: 'Pending' },
  { id: '3', time: '1:15 PM', category: 'Maternal', severity: 4, status: 'Pending' },
  { id: '4', time: '12:50 PM', category: 'General', severity: 2, status: 'Resolved' },
  { id: '5', time: '11:30 AM', category: 'Menstrual', severity: 1, status: 'Resolved' },
];

//todo: remove mock functionality
const mockTrendsData = [
  { name: '6 AM', calls: 12 },
  { name: '9 AM', calls: 19 },
  { name: '12 PM', calls: 28 },
  { name: '3 PM', calls: 35 },
  { name: '6 PM', calls: 22 },
  { name: 'Now', calls: 11 },
];

//todo: remove mock functionality
const mockCategoryData = [
  { label: 'Maternal', count: 45, percentage: 42, color: 'hsl(var(--chart-1))' },
  { label: 'Infant', count: 32, percentage: 30, color: 'hsl(var(--chart-2))' },
  { label: 'Menstrual', count: 18, percentage: 17, color: 'hsl(var(--chart-3))' },
  { label: 'General', count: 12, percentage: 11, color: 'hsl(var(--chart-4))' },
];

export default function Dashboard() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const handleViewAlert = (alert: Alert) => {
    setSelectedAlert(alert);
    setIsAlertModalOpen(true);
  };

  const handleMarkResolved = (alertId: string) => {
    console.log('Marking alert as resolved:', alertId);
    setAlerts(alerts.filter(a => a.id !== alertId));
    setIsAlertModalOpen(false);
    setSelectedAlert(null);
  };

  return (
    <div className="h-screen flex flex-col">
      <DashboardHeader 
        alertCount={alerts.length} 
        onNotificationClick={() => console.log('Notifications clicked')}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatsCard
                title="Calls Today"
                value={127}
                trend={{ value: 12, isPositive: true }}
                icon={Phone}
              />
              <StatsCard
                title="Active Alerts"
                value={alerts.length}
                trend={{ value: 8, isPositive: false }}
                icon={AlertTriangle}
              />
              <StatsCard
                title="Avg Response Time"
                value="8 min"
                trend={{ value: 15, isPositive: true }}
                icon={TrendingUp}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TrendsChart 
                data={mockTrendsData}
                onFilterChange={(filter) => console.log('Filter changed:', filter)}
              />
              <CategoryBreakdownChart data={mockCategoryData} />
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-medium">Recent Calls</h2>
              <RecentCallsTable calls={mockCallData} />
            </div>
          </div>
        </div>

        <AlertFeedSidebar 
          alerts={alerts}
          onViewAlert={handleViewAlert}
        />
      </div>

      <EmergencyAlertModal
        alert={selectedAlert}
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
        onMarkResolved={handleMarkResolved}
      />
    </div>
  );
}
