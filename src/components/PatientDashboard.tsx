import { useState } from 'react';
import { Calendar, FileText, CreditCard, Pill, Clock, Phone, MapPin, Mail, ShoppingCart, Brain, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import EPharmacy from './EPharmacy';
import SymptomChecker from './SymptomChecker';
import FeedbackModule from './FeedbackModule';

const PatientDashboard = () => {
  const [view, setView] = useState<'home' | 'epharmacy' | 'symptoms' | 'feedback'>('home');

  if (view !== 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-blue-light to-white">
        <div className="container mx-auto p-6">
          <Button variant="outline" onClick={() => setView('home')} className="mb-6">← Back to Dashboard</Button>
          {view === 'epharmacy' && <EPharmacy />}
          {view === 'symptoms' && <SymptomChecker />}
          {view === 'feedback' && <FeedbackModule />}
        </div>
      </div>
    );
  }
  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      date: '2024-01-15',
      time: '10:30 AM',
      type: 'Follow-up',
      status: 'confirmed'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'General Medicine',
      date: '2024-01-20',
      time: '2:00 PM',
      type: 'Consultation',
      status: 'pending'
    }
  ];

  const recentRecords = [
    {
      id: 1,
      date: '2024-01-10',
      type: 'Lab Results',
      doctor: 'Dr. Sarah Johnson',
      status: 'Normal'
    },
    {
      id: 2,
      date: '2024-01-08',
      type: 'Prescription',
      doctor: 'Dr. Michael Chen',
      status: 'Active'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-blue-light to-white">
      <div className="container mx-auto p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-medical-blue mb-2">Welcome back, John Doe</h1>
          <p className="text-muted-foreground">Patient ID: PAT-2024-001 | Last visit: January 10, 2024</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="flex items-center p-6">
              <Calendar className="h-8 w-8 text-medical-blue mr-4" />
              <div>
                <p className="font-semibold">Book Appointment</p>
                <p className="text-sm text-muted-foreground">Schedule a visit</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="flex items-center p-6">
              <FileText className="h-8 w-8 text-medical-green mr-4" />
              <div>
                <p className="font-semibold">Medical Records</p>
                <p className="text-sm text-muted-foreground">View history</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="flex items-center p-6">
              <Pill className="h-8 w-8 text-medical-orange mr-4" />
              <div>
                <p className="font-semibold">Prescriptions</p>
                <p className="text-sm text-muted-foreground">Active medications</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="flex items-center p-6">
              <CreditCard className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="font-semibold">Billing</p>
                <p className="text-sm text-muted-foreground">View payments</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setView('epharmacy')}>
            <CardContent className="flex items-center p-6">
              <ShoppingCart className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="font-semibold">E-Pharmacy</p>
                <p className="text-sm text-muted-foreground">Order medicines</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setView('symptoms')}>
            <CardContent className="flex items-center p-6">
              <Brain className="h-8 w-8 text-medical-blue mr-4" />
              <div>
                <p className="font-semibold">Symptom Checker</p>
                <p className="text-sm text-muted-foreground">AI insights</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setView('feedback')}>
            <CardContent className="flex items-center p-6">
              <Star className="h-8 w-8 text-medical-orange mr-4" />
              <div>
                <p className="font-semibold">Feedback</p>
                <p className="text-sm text-muted-foreground">Rate your visit</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Appointments */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-medical-blue" />
                Upcoming Appointments
              </CardTitle>
              <CardDescription>Your scheduled medical appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{appointment.doctor}</h4>
                        <Badge variant={appointment.status === 'confirmed' ? 'default' : 'secondary'}>
                          {appointment.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{appointment.specialty}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {appointment.date}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {appointment.time}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4 space-y-2">
                      <Button size="sm" variant="outline">Reschedule</Button>
                      <Button size="sm" variant="ghost" className="block">Cancel</Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4">
                <Calendar className="h-4 w-4 mr-2" />
                Book New Appointment
              </Button>
            </CardContent>
          </Card>

          {/* Patient Information & Recent Records */}
          <div className="space-y-6">
            {/* Patient Info */}
            <Card>
              <CardHeader>
                <CardTitle>Patient Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">john.doe@email.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">123 Main St, City, ST</span>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium mb-2">Emergency Contact</p>
                  <p className="text-sm text-muted-foreground">Jane Doe - (555) 987-6543</p>
                </div>
                <Button variant="outline" className="w-full">Update Information</Button>
              </CardContent>
            </Card>

            {/* Recent Records */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Records</CardTitle>
                <CardDescription>Latest medical documents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentRecords.map((record) => (
                    <div key={record.id} className="flex items-center justify-between p-3 bg-secondary rounded">
                      <div>
                        <p className="font-medium text-sm">{record.type}</p>
                        <p className="text-xs text-muted-foreground">{record.doctor}</p>
                        <p className="text-xs text-muted-foreground">{record.date}</p>
                      </div>
                      <Badge variant="outline">{record.status}</Badge>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">View All Records</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;