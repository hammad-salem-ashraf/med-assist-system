import { useState } from 'react';
import { Users, Calendar, ClipboardList, Activity, Clock, Phone, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

const DoctorDashboard = () => {
  const [selectedDate, setSelectedDate] = useState('2024-01-15');

  const todaySchedule = [
    {
      id: 1,
      time: '9:00 AM',
      patient: 'Alice Johnson',
      patientId: 'PAT-001',
      type: 'Consultation',
      status: 'completed',
      duration: 30
    },
    {
      id: 2,
      time: '9:30 AM',
      patient: 'Robert Smith',
      patientId: 'PAT-002',
      type: 'Follow-up',
      status: 'in-progress',
      duration: 20
    },
    {
      id: 3,
      time: '10:00 AM',
      patient: 'Maria Garcia',
      patientId: 'PAT-003',
      type: 'New Patient',
      status: 'scheduled',
      duration: 45
    },
    {
      id: 4,
      time: '11:00 AM',
      patient: 'John Wilson',
      patientId: 'PAT-004',
      type: 'Emergency',
      status: 'urgent',
      duration: 30
    }
  ];

  const pendingTasks = [
    {
      id: 1,
      type: 'Lab Results',
      patient: 'Alice Johnson',
      priority: 'high',
      description: 'Review blood work results'
    },
    {
      id: 2,
      type: 'Prescription',
      patient: 'Robert Smith',
      priority: 'medium',
      description: 'Refill medication request'
    },
    {
      id: 3,
      type: 'Report',
      patient: 'Maria Garcia',
      priority: 'low',
      description: 'Complete discharge summary'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-medical-green';
      case 'in-progress': return 'bg-medical-orange';
      case 'urgent': return 'bg-medical-red';
      default: return 'bg-medical-blue';
    }
  };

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
          <h1 className="text-3xl font-bold text-medical-blue mb-2">Good morning, Dr. Sarah Johnson</h1>
          <p className="text-muted-foreground">Cardiology Department | Today: January 15, 2024</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="flex items-center p-6">
              <Users className="h-8 w-8 text-medical-blue mr-4" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Today's Patients</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Calendar className="h-8 w-8 text-medical-green mr-4" />
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-sm text-muted-foreground">Appointments</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <ClipboardList className="h-8 w-8 text-medical-orange mr-4" />
              <div>
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-muted-foreground">Pending Tasks</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Activity className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-sm text-muted-foreground">Emergencies</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-medical-blue" />
                  Today's Schedule
                </span>
                <Button variant="outline" size="sm">
                  <Clock className="h-4 w-4 mr-2" />
                  Manage Schedule
                </Button>
              </CardTitle>
              <CardDescription>Your appointments for {selectedDate}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todaySchedule.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-12 ${getStatusColor(appointment.status)} rounded-full`}></div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="font-semibold">{appointment.time}</p>
                          <Badge variant="outline">{appointment.duration} min</Badge>
                        </div>
                        <p className="font-medium">{appointment.patient}</p>
                        <p className="text-sm text-muted-foreground">{appointment.patientId} • {appointment.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {appointment.status === 'urgent' && (
                        <AlertCircle className="h-4 w-4 text-medical-red" />
                      )}
                      {appointment.status === 'completed' && (
                        <CheckCircle className="h-4 w-4 text-medical-green" />
                      )}
                      <Button size="sm" variant="outline">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                      <Button size="sm">View</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sidebar with Tasks and Quick Actions */}
          <div className="space-y-6">
            {/* Pending Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ClipboardList className="h-5 w-5 mr-2 text-medical-orange" />
                  Pending Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pendingTasks.map((task) => (
                    <div key={task.id} className="p-3 bg-secondary rounded">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-sm">{task.type}</p>
                        <Badge variant={getPriorityColor(task.priority)}>{task.priority}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{task.patient}</p>
                      <p className="text-xs text-muted-foreground">{task.description}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">View All Tasks</Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Add New Patient
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ClipboardList className="h-4 w-4 mr-2" />
                  Create Prescription
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Activity className="h-4 w-4 mr-2" />
                  Lab Results
                </Button>
                <Separator />
                <Button variant="ghost" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Block Time Slot
                </Button>
              </CardContent>
            </Card>

            {/* Emergency Alerts */}
            <Card className="border-medical-red">
              <CardHeader>
                <CardTitle className="flex items-center text-medical-red">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Emergency Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="p-2 bg-red-50 rounded">
                    <p className="text-sm font-medium">Room 203 - Code Blue</p>
                    <p className="text-xs text-muted-foreground">2 minutes ago</p>
                  </div>
                  <div className="p-2 bg-yellow-50 rounded">
                    <p className="text-sm font-medium">ICU - Patient vitals alert</p>
                    <p className="text-xs text-muted-foreground">5 minutes ago</p>
                  </div>
                </div>
                <Button size="sm" className="w-full mt-3">View All Alerts</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;