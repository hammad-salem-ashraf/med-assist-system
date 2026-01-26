import { useState } from 'react';
import { User, Plus, Search, Edit, Eye, Phone, Mail, MapPin, Calendar, FileText, AlertTriangle, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  bloodGroup: string;
  emergencyContact: string;
  allergies: string[];
  medicalHistory: string;
  registrationDate: string;
  patientType: 'inpatient' | 'outpatient';
  status: 'active' | 'discharged' | 'critical';
}

const PatientManagement = () => {
  const { toast } = useToast();
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: 'PAT-001',
      name: 'John Doe',
      age: 35,
      gender: 'Male',
      phone: '+1-555-0123',
      email: 'john.doe@email.com',
      address: '123 Main St, City, State 12345',
      bloodGroup: 'O+',
      emergencyContact: 'Jane Doe - +1-555-0124',
      allergies: ['Penicillin', 'Shellfish'],
      medicalHistory: 'Hypertension, Diabetes Type 2',
      registrationDate: '2024-01-10',
      patientType: 'outpatient',
      status: 'active'
    },
    {
      id: 'PAT-002',
      name: 'Alice Johnson',
      age: 28,
      gender: 'Female',
      phone: '+1-555-0125',
      email: 'alice.johnson@email.com',
      address: '456 Oak Ave, City, State 12345',
      bloodGroup: 'A-',
      emergencyContact: 'Bob Johnson - +1-555-0126',
      allergies: ['Latex'],
      medicalHistory: 'Asthma',
      registrationDate: '2024-01-12',
      patientType: 'inpatient',
      status: 'critical'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({});

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  const handleAddPatient = () => {
    // Validate required fields
    if (!newPatient.name || !newPatient.age || !newPatient.gender || !newPatient.phone) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields (Name, Age, Gender, Phone)",
        variant: "destructive"
      });
      return;
    }

    const patient: Patient = {
      ...newPatient,
      id: `PAT-${String(patients.length + 1).padStart(3, '0')}`,
      registrationDate: new Date().toISOString().split('T')[0],
      status: 'active',
      allergies: newPatient.allergies || [],
      patientType: newPatient.patientType || 'outpatient'
    } as Patient;
    
    setPatients([...patients, patient]);
    setNewPatient({});
    setShowAddPatient(false);
    
    toast({
      title: "Patient Registered",
      description: `${patient.name} has been successfully registered with ID ${patient.id}`,
    });
  };

  const handleDeletePatient = (patientId: string) => {
    setPatients(patients.filter(p => p.id !== patientId));
    toast({
      title: "Patient Removed",
      description: `Patient ${patientId} has been removed from the system`,
    });
  };

  const handleUpdateStatus = (patientId: string, status: Patient['status']) => {
    setPatients(patients.map(p => 
      p.id === patientId ? { ...p, status } : p
    ));
    toast({
      title: "Status Updated",
      description: `Patient status updated to ${status}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'destructive';
      case 'active': return 'default';
      case 'discharged': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Patient Management</h2>
          <p className="text-muted-foreground">Manage patient registration, records, and information</p>
        </div>
        <Dialog open={showAddPatient} onOpenChange={setShowAddPatient}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add New Patient
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Register New Patient</DialogTitle>
              <DialogDescription>Enter patient information for registration</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={newPatient.name || ''}
                  onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  value={newPatient.age || ''}
                  onChange={(e) => setNewPatient({...newPatient, age: parseInt(e.target.value)})}
                  placeholder="Enter age"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select onValueChange={(value) => setNewPatient({...newPatient, gender: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select onValueChange={(value) => setNewPatient({...newPatient, bloodGroup: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A+">A+</SelectItem>
                    <SelectItem value="A-">A-</SelectItem>
                    <SelectItem value="B+">B+</SelectItem>
                    <SelectItem value="B-">B-</SelectItem>
                    <SelectItem value="AB+">AB+</SelectItem>
                    <SelectItem value="AB-">AB-</SelectItem>
                    <SelectItem value="O+">O+</SelectItem>
                    <SelectItem value="O-">O-</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={newPatient.phone || ''}
                  onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newPatient.email || ''}
                  onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                  placeholder="Enter email address"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={newPatient.address || ''}
                  onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                  placeholder="Enter full address"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact</Label>
                <Input
                  id="emergencyContact"
                  value={newPatient.emergencyContact || ''}
                  onChange={(e) => setNewPatient({...newPatient, emergencyContact: e.target.value})}
                  placeholder="Name - Phone Number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientType">Patient Type</Label>
                <Select onValueChange={(value: 'inpatient' | 'outpatient') => setNewPatient({...newPatient, patientType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="outpatient">Outpatient</SelectItem>
                    <SelectItem value="inpatient">Inpatient</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="allergies">Known Allergies</Label>
                <Input
                  id="allergies"
                  value={newPatient.allergies?.join(', ') || ''}
                  onChange={(e) => setNewPatient({...newPatient, allergies: e.target.value.split(', ').filter(Boolean)})}
                  placeholder="Enter allergies (comma separated)"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="medicalHistory">Medical History</Label>
                <Textarea
                  id="medicalHistory"
                  value={newPatient.medicalHistory || ''}
                  onChange={(e) => setNewPatient({...newPatient, medicalHistory: e.target.value})}
                  placeholder="Enter medical history and conditions"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAddPatient(false)}>Cancel</Button>
              <Button onClick={handleAddPatient}>Register Patient</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Patient Directory</CardTitle>
              <CardDescription>Search and manage patient records</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Age/Gender</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.id}</TableCell>
                  <TableCell>{patient.name}</TableCell>
                  <TableCell>{patient.age} / {patient.gender}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 mr-1" />
                        {patient.phone}
                      </div>
                      {patient.email && (
                        <div className="flex items-center mt-1">
                          <Mail className="h-3 w-3 mr-1" />
                          {patient.email}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{patient.bloodGroup}</TableCell>
                  <TableCell>
                    <Badge variant={patient.patientType === 'inpatient' ? 'default' : 'secondary'}>
                      {patient.patientType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(patient.status)}>
                      {patient.status}
                      {patient.status === 'critical' && <AlertTriangle className="h-3 w-3 ml-1" />}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedPatient(patient)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Patient Details Dialog */}
      <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedPatient && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  {selectedPatient.name} - {selectedPatient.id}
                </DialogTitle>
                <DialogDescription>Complete patient information and medical records</DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="medical">Medical History</TabsTrigger>
                  <TabsTrigger value="appointments">Appointments</TabsTrigger>
                  <TabsTrigger value="billing">Billing</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Personal Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedPatient.age} years old, {selectedPatient.gender}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedPatient.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedPatient.email}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                          <span className="text-sm">{selectedPatient.address}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>Registered: {selectedPatient.registrationDate}</span>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Medical Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <span className="font-medium">Blood Group: </span>
                          <Badge variant="outline">{selectedPatient.bloodGroup}</Badge>
                        </div>
                        <div>
                          <span className="font-medium">Patient Type: </span>
                          <Badge variant={selectedPatient.patientType === 'inpatient' ? 'default' : 'secondary'}>
                            {selectedPatient.patientType}
                          </Badge>
                        </div>
                        <div>
                          <span className="font-medium">Status: </span>
                          <Badge variant={getStatusColor(selectedPatient.status)}>
                            {selectedPatient.status}
                          </Badge>
                        </div>
                        <div>
                          <span className="font-medium">Emergency Contact:</span>
                          <p className="text-sm text-muted-foreground mt-1">{selectedPatient.emergencyContact}</p>
                        </div>
                        {selectedPatient.allergies.length > 0 && (
                          <div>
                            <span className="font-medium">Allergies:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {selectedPatient.allergies.map((allergy, index) => (
                                <Badge key={index} variant="destructive" className="text-xs">
                                  {allergy}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                  
                  {selectedPatient.medicalHistory && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Medical History</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{selectedPatient.medicalHistory}</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
                
                <TabsContent value="medical">
                  <Card>
                    <CardHeader>
                      <CardTitle>Medical Records</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">Medical records and treatment history will be displayed here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="appointments">
                  <Card>
                    <CardHeader>
                      <CardTitle>Appointment History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">Patient appointment history will be displayed here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="billing">
                  <Card>
                    <CardHeader>
                      <CardTitle>Billing Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">Patient billing and payment history will be displayed here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PatientManagement;