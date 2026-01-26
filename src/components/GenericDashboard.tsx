import { Users, Calendar, ClipboardList, Activity, Settings, Bell, FileText, Pill, FlaskConical, CreditCard } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface GenericDashboardProps {
  role: string;
  userName: string;
}

const roleConfig: Record<string, {
  title: string;
  department: string;
  stats: { icon: React.ComponentType<any>; label: string; value: string | number }[];
  quickActions: { icon: React.ComponentType<any>; label: string }[];
  tasks: { id: number; title: string; priority: string; description: string }[];
}> = {
  nurse: {
    title: 'Nurse',
    department: 'Nursing Station',
    stats: [
      { icon: Users, label: 'Assigned Patients', value: 8 },
      { icon: Activity, label: 'Vitals Pending', value: 3 },
      { icon: Pill, label: 'Medications Due', value: 12 },
      { icon: ClipboardList, label: 'Tasks Today', value: 15 },
    ],
    quickActions: [
      { icon: Activity, label: 'Record Vitals' },
      { icon: Pill, label: 'Administer Medication' },
      { icon: ClipboardList, label: 'Update Patient Notes' },
      { icon: Bell, label: 'View Alerts' },
    ],
    tasks: [
      { id: 1, title: 'Morning Rounds', priority: 'high', description: 'Complete vitals for Ward A patients' },
      { id: 2, title: 'Medication Administration', priority: 'high', description: 'Administer 10:00 AM medications' },
      { id: 3, title: 'Patient Transfer', priority: 'medium', description: 'Prepare Room 305 for new admission' },
    ],
  },
  pharmacist: {
    title: 'Pharmacist',
    department: 'Pharmacy',
    stats: [
      { icon: Pill, label: 'Pending Prescriptions', value: 24 },
      { icon: ClipboardList, label: 'Processed Today', value: 156 },
      { icon: Activity, label: 'Low Stock Items', value: 8 },
      { icon: CreditCard, label: "Today's Sales", value: '$4,250' },
    ],
    quickActions: [
      { icon: Pill, label: 'Dispense Medication' },
      { icon: ClipboardList, label: 'Review Prescription' },
      { icon: Activity, label: 'Check Inventory' },
      { icon: FileText, label: 'Drug Interaction Check' },
    ],
    tasks: [
      { id: 1, title: 'Prescription Verification', priority: 'high', description: '12 prescriptions awaiting verification' },
      { id: 2, title: 'Inventory Reorder', priority: 'medium', description: 'Submit order for low stock medications' },
      { id: 3, title: 'Expiry Check', priority: 'low', description: 'Review medications expiring this month' },
    ],
  },
  'lab-tech': {
    title: 'Lab Technician',
    department: 'Laboratory',
    stats: [
      { icon: FlaskConical, label: 'Pending Tests', value: 18 },
      { icon: ClipboardList, label: 'Completed Today', value: 45 },
      { icon: Activity, label: 'Critical Results', value: 2 },
      { icon: Users, label: 'Samples Received', value: 32 },
    ],
    quickActions: [
      { icon: FlaskConical, label: 'Process Sample' },
      { icon: FileText, label: 'Upload Results' },
      { icon: Activity, label: 'View Critical Tests' },
      { icon: ClipboardList, label: 'Equipment Status' },
    ],
    tasks: [
      { id: 1, title: 'Critical Results', priority: 'high', description: '2 critical values need immediate reporting' },
      { id: 2, title: 'Sample Processing', priority: 'medium', description: '18 samples awaiting processing' },
      { id: 3, title: 'Quality Control', priority: 'low', description: 'Complete daily QC for analyzers' },
    ],
  },
  receptionist: {
    title: 'Receptionist',
    department: 'Front Desk',
    stats: [
      { icon: Users, label: 'Check-ins Today', value: 34 },
      { icon: Calendar, label: 'Appointments', value: 52 },
      { icon: ClipboardList, label: 'Pending Registration', value: 5 },
      { icon: Activity, label: 'Queue Length', value: 3 },
    ],
    quickActions: [
      { icon: Users, label: 'Register Patient' },
      { icon: Calendar, label: 'Book Appointment' },
      { icon: ClipboardList, label: 'Check-in Patient' },
      { icon: CreditCard, label: 'Process Payment' },
    ],
    tasks: [
      { id: 1, title: 'Patient Check-ins', priority: 'high', description: '3 patients waiting in queue' },
      { id: 2, title: 'Appointment Confirmations', priority: 'medium', description: 'Confirm tomorrow\'s appointments' },
      { id: 3, title: 'Registration Forms', priority: 'low', description: '5 pending registrations to complete' },
    ],
  },
};

const GenericDashboard = ({ role, userName }: GenericDashboardProps) => {
  const config = roleConfig[role] || roleConfig.receptionist;
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-blue-light to-white">
      <div className="container mx-auto p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-medical-blue mb-2">Welcome, {userName}</h1>
          <p className="text-muted-foreground">{config.title} | {config.department} | {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {config.stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="flex items-center p-6">
                  <IconComponent className="h-8 w-8 text-medical-blue mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ClipboardList className="h-5 w-5 mr-2 text-medical-blue" />
                  Today's Tasks
                </CardTitle>
                <CardDescription>Your pending tasks for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {config.tasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="font-semibold">{task.title}</p>
                          <Badge variant={getPriorityColor(task.priority)}>{task.priority}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{task.description}</p>
                      </div>
                      <Button size="sm">Start</Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">View All Tasks</Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-medical-green" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Your recent actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-secondary rounded">
                    <div>
                      <p className="font-medium text-sm">Completed task: Patient check-in</p>
                      <p className="text-xs text-muted-foreground">10 minutes ago</p>
                    </div>
                    <Badge variant="outline">Completed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-secondary rounded">
                    <div>
                      <p className="font-medium text-sm">Updated patient record</p>
                      <p className="text-xs text-muted-foreground">25 minutes ago</p>
                    </div>
                    <Badge variant="outline">Updated</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-secondary rounded">
                    <div>
                      <p className="font-medium text-sm">Logged in to system</p>
                      <p className="text-xs text-muted-foreground">1 hour ago</p>
                    </div>
                    <Badge variant="outline">Login</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {config.quickActions.map((action, index) => {
                  const IconComponent = action.icon;
                  return (
                    <Button key={index} variant={index === 0 ? 'default' : 'outline'} className="w-full justify-start">
                      <IconComponent className="h-4 w-4 mr-2" />
                      {action.label}
                    </Button>
                  );
                })}
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2 text-medical-orange" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-secondary rounded">
                    <p className="font-medium text-sm">System Update</p>
                    <p className="text-xs text-muted-foreground">New features available - 1 hour ago</p>
                  </div>
                  <div className="p-3 bg-secondary rounded">
                    <p className="font-medium text-sm">Shift Reminder</p>
                    <p className="text-xs text-muted-foreground">Your shift ends in 2 hours</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">View All</Button>
              </CardContent>
            </Card>

            {/* Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Quick Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Account Settings
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Bell className="h-4 w-4 mr-2" />
                  Notification Preferences
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenericDashboard;
