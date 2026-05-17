import { useState } from 'react';
import HospitalHeader from '@/components/HospitalHeader';
import RoleSelector from '@/components/RoleSelector';
import PatientDashboard from '@/components/PatientDashboard';
import DoctorDashboard from '@/components/DoctorDashboard';
import AdminDashboard from '@/components/AdminDashboard';
import GenericDashboard from '@/components/GenericDashboard';
import Chatbot from '@/components/Chatbot';
import heroImage from '@/assets/hospital-hero.jpg';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Shield, Users, Calendar, Clock, Award } from 'lucide-react';

const Index = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const getRoleName = (role: string) => {
    const roleNames: Record<string, string> = {
      patient: 'John Doe',
      doctor: 'Dr. Sarah Johnson',
      admin: 'Admin User',
      nurse: 'Nurse Williams',
      pharmacist: 'James Pharmacist',
      'lab-tech': 'Lab Tech Smith',
      receptionist: 'Reception Staff'
    };
    return roleNames[role] || 'User Name';
  };

  const handleRoleSelect = (role: string) => {
    // Simulate user login with selected role
    setCurrentUser({
      name: getRoleName(role),
      role: role,
      avatar: null
    });
    setShowRoleSelector(false);
  };

  const handleGetStarted = () => {
    setShowRoleSelector(true);
  };

  const renderDashboard = () => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case 'patient':
        return <PatientDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'nurse':
      case 'pharmacist':
      case 'lab-tech':
      case 'receptionist':
        return <GenericDashboard role={currentUser.role} userName={currentUser.name} />;
      default:
        return <PatientDashboard />;
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setShowRoleSelector(false);
  };

  // Show role selector if user clicked get started
  if (showRoleSelector && !currentUser) {
    return <RoleSelector onRoleSelect={handleRoleSelect} />;
  }

  // Show appropriate dashboard if user is logged in
  if (currentUser) {
    return (
      <div>
        <HospitalHeader currentUser={currentUser} onRoleChange={handleRoleSelect} onLogout={handleLogout} />
        {renderDashboard()}
        <Chatbot />
      </div>
    );
  }

  // Show landing page
  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-blue-light to-white">
      <HospitalHeader onRoleChange={handleRoleSelect} />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-medical-blue leading-tight">
                Smart Hospital Management System
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Streamline healthcare operations with our integrated HMS platform. 
                Manage patients, appointments, medical records, and hospital resources 
                with advanced security and real-time collaboration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8" onClick={handleGetStarted}>
                  Get Started
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-medical-green" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-medical-blue" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4 text-medical-orange" />
                  <span>Award Winning</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Modern Hospital Management" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-medical-blue/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-medical-blue mb-4">
              Comprehensive Healthcare Management
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform provides everything needed to run a modern healthcare facility efficiently
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-medical-blue mb-4" />
                <CardTitle>Patient Management</CardTitle>
                <CardDescription>
                  Complete patient registration, medical history, and treatment tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Patient registration & profiles</li>
                  <li>• Medical history tracking</li>
                  <li>• Treatment records management</li>
                  <li>• Emergency contact system</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="h-12 w-12 text-medical-green mb-4" />
                <CardTitle>Appointment System</CardTitle>
                <CardDescription>
                  Advanced scheduling with automated reminders and calendar integration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Smart scheduling algorithms</li>
                  <li>• SMS & email reminders</li>
                  <li>• Doctor availability management</li>
                  <li>• Emergency appointment handling</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Activity className="h-12 w-12 text-medical-orange mb-4" />
                <CardTitle>Clinical Workflows</CardTitle>
                <CardDescription>
                  Streamlined processes for medical staff and clinical operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Digital prescriptions</li>
                  <li>• Lab result management</li>
                  <li>• Pharmacy integration</li>
                  <li>• Billing & insurance</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[image:var(--gradient-medical)] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Healthcare Operations?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of healthcare providers using SmartCare HMS
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="px-8" onClick={handleGetStarted}>
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="px-8 text-white border-white hover:bg-white hover:text-medical-blue">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
      <Chatbot />
    </div>
  );
};

export default Index;