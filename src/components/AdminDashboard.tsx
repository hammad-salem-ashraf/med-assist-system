import { useState } from 'react';
import { BarChart, Users, Calendar, DollarSign, Activity, TrendingUp, Bed, Pill, UserCheck, AlertTriangle, ShoppingCart, Brain, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import PatientManagement from './PatientManagement';
import DoctorManagement from './DoctorManagement';
import AppointmentSystem from './AppointmentSystem';
import PharmacyModule from './PharmacyModule';
import LabModule from './LabModule';
import BillingModule from './BillingModule';
import BedManagement from './BedManagement';
import MultiHospital from './MultiHospital';
import EPharmacy from './EPharmacy';
import SymptomChecker from './SymptomChecker';
import FeedbackModule from './FeedbackModule';
import { Building2, TestTube, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [activeModule, setActiveModule] = useState<'dashboard' | 'patients' | 'doctors' | 'appointments' | 'pharmacy' | 'lab' | 'billing' | 'beds' | 'network' | 'epharmacy' | 'symptoms' | 'feedback'>('dashboard');
  const { toast } = useToast();

  // Mock data for dashboard
  const stats = {
    totalPatients: 1247,
    todayPatients: 45,
    totalDoctors: 28,
    activeDoctors: 25,
    totalAppointments: 156,
    todayAppointments: 43,
    totalRevenue: 125400,
    todayRevenue: 4250,
    bedOccupancy: 78,
    totalBeds: 120,
    emergencyCases: 8,
    pharmacySales: 15600
  };

  const recentActivities = [
    {
      id: 1,
      type: 'patient',
      action: 'New patient registered',
      details: 'John Smith - PAT-001',
      time: '10 minutes ago',
      status: 'success'
    },
    {
      id: 2,
      type: 'appointment',
      action: 'Emergency appointment scheduled',
      details: 'Dr. Sarah Johnson - Room 203',
      time: '25 minutes ago',
      status: 'urgent'
    },
    {
      id: 3,
      type: 'billing',
      action: 'Payment received',
      details: '$350 - Insurance claim processed',
      time: '1 hour ago',
      status: 'success'
    },
    {
      id: 4,
      type: 'inventory',
      action: 'Low stock alert',
      details: 'Paracetamol - 15 units remaining',
      time: '2 hours ago',
      status: 'warning'
    },
    {
      id: 5,
      type: 'staff',
      action: 'Doctor checked in',
      details: 'Dr. Michael Chen - Cardiology',
      time: '3 hours ago',
      status: 'info'
    }
  ];

  const departmentStats = [
    { name: 'Cardiology', patients: 145, revenue: 25600, doctors: 4, occupancy: 85 },
    { name: 'General Medicine', patients: 298, revenue: 18900, doctors: 6, occupancy: 72 },
    { name: 'Pediatrics', patients: 187, revenue: 14200, doctors: 3, occupancy: 68 },
    { name: 'Orthopedics', patients: 132, revenue: 22400, doctors: 4, occupancy: 81 },
    { name: 'Neurology', patients: 95, revenue: 31200, doctors: 3, occupancy: 73 },
    { name: 'Emergency', patients: 201, revenue: 15800, doctors: 5, occupancy: 95 }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Staff Meeting',
      time: '2:00 PM - 3:00 PM',
      type: 'meeting',
      attendees: 15
    },
    {
      id: 2,
      title: 'Equipment Maintenance',
      time: '4:00 PM - 6:00 PM',
      type: 'maintenance',
      location: 'ICU'
    },
    {
      id: 3,
      title: 'New Doctor Orientation',
      time: '9:00 AM Tomorrow',
      type: 'orientation',
      attendees: 2
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'patient': return <Users className="h-4 w-4" />;
      case 'appointment': return <Calendar className="h-4 w-4" />;
      case 'billing': return <DollarSign className="h-4 w-4" />;
      case 'inventory': return <Pill className="h-4 w-4" />;
      case 'staff': return <UserCheck className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getActivityColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-medical-green';
      case 'urgent': return 'text-medical-red';
      case 'warning': return 'text-medical-orange';
      case 'info': return 'text-medical-blue';
      default: return 'text-muted-foreground';
    }
  };

  const generateReport = () => {
    toast({
      title: "Report Generated",
      description: "Hospital performance report has been generated and downloaded.",
    });
  };

  // If a module is active, render that module
  if (activeModule !== 'dashboard') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-blue-light to-white">
        <div className="container mx-auto p-6">
          <div className="mb-6">
            <Button variant="outline" onClick={() => setActiveModule('dashboard')}>
              ← Back to Dashboard
            </Button>
          </div>
          {activeModule === 'patients' && <PatientManagement />}
          {activeModule === 'doctors' && <DoctorManagement />}
          {activeModule === 'appointments' && <AppointmentSystem />}
          {activeModule === 'pharmacy' && <PharmacyModule />}
          {activeModule === 'lab' && <LabModule />}
          {activeModule === 'billing' && <BillingModule />}
          {activeModule === 'beds' && <BedManagement />}
          {activeModule === 'network' && <MultiHospital />}
          {activeModule === 'epharmacy' && <EPharmacy />}
          {activeModule === 'symptoms' && <SymptomChecker />}
          {activeModule === 'feedback' && <FeedbackModule />}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-blue-light to-white">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-medical-blue mb-2">Hospital Admin Dashboard</h1>
          <p className="text-muted-foreground">Complete overview of hospital operations and management</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="flex items-center p-6">
              <Users className="h-8 w-8 text-medical-blue mr-4" />
              <div>
                <p className="text-2xl font-bold">{stats.totalPatients}</p>
                <p className="text-sm text-muted-foreground">Total Patients</p>
                <p className="text-xs text-medical-green">+{stats.todayPatients} today</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <UserCheck className="h-8 w-8 text-medical-green mr-4" />
              <div>
                <p className="text-2xl font-bold">{stats.activeDoctors}/{stats.totalDoctors}</p>
                <p className="text-sm text-muted-foreground">Active Doctors</p>
                <p className="text-xs text-muted-foreground">On duty today</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Calendar className="h-8 w-8 text-medical-orange mr-4" />
              <div>
                <p className="text-2xl font-bold">{stats.todayAppointments}</p>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
                <p className="text-xs text-muted-foreground">of {stats.totalAppointments} total</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <DollarSign className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="text-2xl font-bold">${stats.todayRevenue.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Today's Revenue</p>
                <p className="text-xs text-medical-green">+12% vs yesterday</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Secondary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center">
                <Bed className="h-8 w-8 text-medical-blue mr-4" />
                <div>
                  <p className="text-xl font-bold">{stats.bedOccupancy}%</p>
                  <p className="text-sm text-muted-foreground">Bed Occupancy</p>
                </div>
              </div>
              <Progress value={stats.bedOccupancy} className="w-20" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <AlertTriangle className="h-8 w-8 text-medical-red mr-4" />
              <div>
                <p className="text-xl font-bold">{stats.emergencyCases}</p>
                <p className="text-sm text-muted-foreground">Emergency Cases</p>
                <p className="text-xs text-medical-red">Active now</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Pill className="h-8 w-8 text-medical-green mr-4" />
              <div>
                <p className="text-xl font-bold">${stats.pharmacySales.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Pharmacy Sales</p>
                <p className="text-xs text-medical-green">Today</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Department Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart className="h-5 w-5 mr-2 text-medical-blue" />
                  Department Performance
                </CardTitle>
                <CardDescription>Performance metrics by department</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Department</TableHead>
                      <TableHead>Patients</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Doctors</TableHead>
                      <TableHead>Occupancy</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {departmentStats.map((dept) => (
                      <TableRow key={dept.name}>
                        <TableCell className="font-medium">{dept.name}</TableCell>
                        <TableCell>{dept.patients}</TableCell>
                        <TableCell>${dept.revenue.toLocaleString()}</TableCell>
                        <TableCell>{dept.doctors}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Progress value={dept.occupancy} className="w-16" />
                            <span className="text-sm">{dept.occupancy}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Revenue Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-medical-green" />
                    Revenue Analytics
                  </span>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant={selectedPeriod === 'today' ? 'default' : 'outline'}
                      onClick={() => setSelectedPeriod('today')}
                    >
                      Today
                    </Button>
                    <Button 
                      size="sm" 
                      variant={selectedPeriod === 'week' ? 'default' : 'outline'}
                      onClick={() => setSelectedPeriod('week')}
                    >
                      Week
                    </Button>
                    <Button 
                      size="sm" 
                      variant={selectedPeriod === 'month' ? 'default' : 'outline'}
                      onClick={() => setSelectedPeriod('month')}
                    >
                      Month
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>Financial performance overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-medical-blue">${stats.totalRevenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-medical-green">+15.2%</p>
                    <p className="text-sm text-muted-foreground">Growth Rate</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-medical-orange">${(stats.totalRevenue * 0.23).toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Operating Costs</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">${(stats.totalRevenue * 0.77).toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Net Profit</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-medical-orange" />
                  Recent Activities
                </CardTitle>
                <CardDescription>Latest system activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className={`${getActivityColor(activity.status)} mt-1`}>
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.details}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">View All Activities</Button>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-medical-blue" />
                  Upcoming Events
                </CardTitle>
                <CardDescription>Scheduled events and meetings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="p-3 bg-secondary rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-sm">{event.title}</p>
                        <Badge variant="outline" className="text-xs">
                          {event.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                      {event.attendees && (
                        <p className="text-xs text-muted-foreground">{event.attendees} attendees</p>
                      )}
                      {event.location && (
                        <p className="text-xs text-muted-foreground">Location: {event.location}</p>
                      )}
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">View Calendar</Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" onClick={() => setActiveModule('patients')}>
                  <Users className="h-4 w-4 mr-2" />
                  Patient Management
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('doctors')}>
                  <UserCheck className="h-4 w-4 mr-2" />
                  Doctor Management
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('appointments')}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Appointment System
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('pharmacy')}>
                  <Pill className="h-4 w-4 mr-2" />
                  Pharmacy
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('lab')}>
                  <TestTube className="h-4 w-4 mr-2" />
                  Laboratory
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('billing')}>
                  <DollarSign className="h-4 w-4 mr-2" />
                  Billing & Finance
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('beds')}>
                  <Bed className="h-4 w-4 mr-2" />
                  Bed Management
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('network')}>
                  <Building2 className="h-4 w-4 mr-2" />
                  Multi-Hospital Network
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('epharmacy')}>
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  E-Pharmacy
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('symptoms')}>
                  <Brain className="h-4 w-4 mr-2" />
                  AI Symptom Checker
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setActiveModule('feedback')}>
                  <Star className="h-4 w-4 mr-2" />
                  Patient Feedback
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={generateReport}>
                  <BarChart className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;