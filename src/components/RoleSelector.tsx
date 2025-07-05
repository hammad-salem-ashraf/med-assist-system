import { useState } from 'react';
import { User, UserCheck, Stethoscope, Shield, Pill, FlaskConical, ClipboardList } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Role {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  access: string[];
}

const roles: Role[] = [
  {
    id: 'patient',
    name: 'Patient',
    description: 'Book appointments, view medical records, and manage health information',
    icon: User,
    color: 'bg-medical-blue',
    access: ['Appointments', 'Medical Records', 'Billing', 'Prescriptions']
  },
  {
    id: 'doctor',
    name: 'Doctor',
    description: 'Manage patients, create prescriptions, and access medical records',
    icon: Stethoscope,
    color: 'bg-medical-green',
    access: ['Patient Management', 'Prescriptions', 'Lab Reports', 'Schedules']
  },
  {
    id: 'nurse',
    name: 'Nurse',
    description: 'Patient care management, vital monitoring, and medication administration',
    icon: UserCheck,
    color: 'bg-medical-orange',
    access: ['Patient Care', 'Vital Signs', 'Medication', 'Reports']
  },
  {
    id: 'admin',
    name: 'Administrator',
    description: 'Full system access, user management, and hospital operations',
    icon: Shield,
    color: 'bg-medical-red',
    access: ['All Modules', 'User Management', 'Reports', 'Settings']
  },
  {
    id: 'pharmacist',
    name: 'Pharmacist',
    description: 'Manage pharmacy inventory, validate prescriptions, and dispensing',
    icon: Pill,
    color: 'bg-purple-600',
    access: ['Inventory', 'Prescriptions', 'Drug Database', 'Billing']
  },
  {
    id: 'lab-tech',
    name: 'Lab Technician',
    description: 'Process lab tests, upload results, and manage diagnostic equipment',
    icon: FlaskConical,
    color: 'bg-teal-600',
    access: ['Lab Tests', 'Results', 'Equipment', 'Reports']
  },
  {
    id: 'receptionist',
    name: 'Receptionist',
    description: 'Patient registration, appointment scheduling, and front desk operations',
    icon: ClipboardList,
    color: 'bg-indigo-600',
    access: ['Registration', 'Appointments', 'Billing', 'Check-in']
  }
];

interface RoleSelectorProps {
  onRoleSelect: (role: string) => void;
}

const RoleSelector = ({ onRoleSelect }: RoleSelectorProps) => {
  const [selectedRole, setSelectedRole] = useState<string>('');

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    onRoleSelect(roleId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-blue-light to-white p-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-medical-blue mb-4">Welcome to SmartCare HMS</h1>
          <p className="text-xl text-muted-foreground mb-8">Please select your role to continue</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {roles.map((role) => {
            const IconComponent = role.icon;
            return (
              <Card 
                key={role.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 ${
                  selectedRole === role.id ? 'ring-2 ring-medical-blue shadow-lg' : ''
                }`}
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardHeader className="text-center pb-2">
                  <div className={`w-16 h-16 ${role.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{role.name}</CardTitle>
                  <CardDescription className="text-sm">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Access includes:</p>
                    <div className="flex flex-wrap gap-1">
                      {role.access.map((access, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {access}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {selectedRole === role.id && (
                    <Button className="w-full mt-4" onClick={() => onRoleSelect(role.id)}>
                      Continue as {role.name}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RoleSelector;