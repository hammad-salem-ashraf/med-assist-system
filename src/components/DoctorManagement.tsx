import { useState } from 'react';
import { User, UserPlus, Search, Edit, Eye, Phone, Mail, MapPin, Calendar, Stethoscope, Clock, Award, Trash2 } from 'lucide-react';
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
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  qualification: string;
  experience: number;
  licenseNumber: string;
  address: string;
  dateOfJoining: string;
  consultationFee: number;
  emergencyContact: string;
  availability: {
    monday: { available: boolean; startTime: string; endTime: string; };
    tuesday: { available: boolean; startTime: string; endTime: string; };
    wednesday: { available: boolean; startTime: string; endTime: string; };
    thursday: { available: boolean; startTime: string; endTime: string; };
    friday: { available: boolean; startTime: string; endTime: string; };
    saturday: { available: boolean; startTime: string; endTime: string; };
    sunday: { available: boolean; startTime: string; endTime: string; };
  };
  status: 'active' | 'on-leave' | 'inactive';
  rating: number;
  totalPatients: number;
  todayAppointments: number;
}

const DoctorManagement = () => {
  const { toast } = useToast();
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: 'DOC-001',
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@hospital.com',
      phone: '+1-555-0200',
      specialization: 'Cardiologist',
      department: 'Cardiology',
      qualification: 'MD, DM Cardiology',
      experience: 12,
      licenseNumber: 'MED-12345',
      address: '123 Medical Plaza, City, State 12345',
      dateOfJoining: '2020-03-15',
      consultationFee: 150,
      emergencyContact: 'Dr. Mike Johnson - +1-555-0201',
      availability: {
        monday: { available: true, startTime: '09:00', endTime: '17:00' },
        tuesday: { available: true, startTime: '09:00', endTime: '17:00' },
        wednesday: { available: true, startTime: '09:00', endTime: '17:00' },
        thursday: { available: true, startTime: '09:00', endTime: '17:00' },
        friday: { available: true, startTime: '09:00', endTime: '17:00' },
        saturday: { available: true, startTime: '09:00', endTime: '13:00' },
        sunday: { available: false, startTime: '', endTime: '' }
      },
      status: 'active',
      rating: 4.8,
      totalPatients: 1250,
      todayAppointments: 8
    },
    {
      id: 'DOC-002',
      name: 'Dr. Michael Chen',
      email: 'michael.chen@hospital.com',
      phone: '+1-555-0202',
      specialization: 'General Physician',
      department: 'General Medicine',
      qualification: 'MBBS, MD Internal Medicine',
      experience: 8,
      licenseNumber: 'MED-12346',
      address: '456 Health Street, City, State 12345',
      dateOfJoining: '2022-01-10',
      consultationFee: 100,
      emergencyContact: 'Dr. Lisa Chen - +1-555-0203',
      availability: {
        monday: { available: true, startTime: '08:00', endTime: '16:00' },
        tuesday: { available: true, startTime: '08:00', endTime: '16:00' },
        wednesday: { available: true, startTime: '08:00', endTime: '16:00' },
        thursday: { available: true, startTime: '08:00', endTime: '16:00' },
        friday: { available: true, startTime: '08:00', endTime: '16:00' },
        saturday: { available: false, startTime: '', endTime: '' },
        sunday: { available: false, startTime: '', endTime: '' }
      },
      status: 'active',
      rating: 4.6,
      totalPatients: 980,
      todayAppointments: 12
    },
    {
      id: 'DOC-003',
      name: 'Dr. Emily Davis',
      email: 'emily.davis@hospital.com',
      phone: '+1-555-0204',
      specialization: 'Pediatrician',
      department: 'Pediatrics',
      qualification: 'MBBS, MD Pediatrics',
      experience: 15,
      licenseNumber: 'MED-12347',
      address: '789 Children Ave, City, State 12345',
      dateOfJoining: '2018-06-20',
      consultationFee: 120,
      emergencyContact: 'Dr. Robert Davis - +1-555-0205',
      availability: {
        monday: { available: true, startTime: '10:00', endTime: '18:00' },
        tuesday: { available: true, startTime: '10:00', endTime: '18:00' },
        wednesday: { available: true, startTime: '10:00', endTime: '18:00' },
        thursday: { available: false, startTime: '', endTime: '' },
        friday: { available: true, startTime: '10:00', endTime: '18:00' },
        saturday: { available: true, startTime: '10:00', endTime: '14:00' },
        sunday: { available: false, startTime: '', endTime: '' }
      },
      status: 'on-leave',
      rating: 4.9,
      totalPatients: 1850,
      todayAppointments: 0
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [newDoctor, setNewDoctor] = useState<Partial<Doctor>>({});
  const [filterDepartment, setFilterDepartment] = useState('all');

  const departments = ['Cardiology', 'General Medicine', 'Pediatrics', 'Orthopedics', 'Neurology', 'Dermatology', 'ENT', 'Gynecology'];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || doctor.department === filterDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  const handleAddDoctor = () => {
    // Validate required fields
    if (!newDoctor.name || !newDoctor.email || !newDoctor.phone || !newDoctor.specialization || 
        !newDoctor.department || !newDoctor.qualification || !newDoctor.experience || !newDoctor.licenseNumber) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // Initialize default availability
    const defaultAvailability = {
      monday: { available: true, startTime: '09:00', endTime: '17:00' },
      tuesday: { available: true, startTime: '09:00', endTime: '17:00' },
      wednesday: { available: true, startTime: '09:00', endTime: '17:00' },
      thursday: { available: true, startTime: '09:00', endTime: '17:00' },
      friday: { available: true, startTime: '09:00', endTime: '17:00' },
      saturday: { available: false, startTime: '', endTime: '' },
      sunday: { available: false, startTime: '', endTime: '' }
    };

    const doctor: Doctor = {
      ...newDoctor,
      id: `DOC-${String(doctors.length + 1).padStart(3, '0')}`,
      dateOfJoining: new Date().toISOString().split('T')[0],
      status: 'active',
      rating: 0,
      totalPatients: 0,
      todayAppointments: 0,
      availability: defaultAvailability,
      consultationFee: newDoctor.consultationFee || 100
    } as Doctor;
    
    setDoctors([...doctors, doctor]);
    setNewDoctor({});
    setShowAddDoctor(false);
    
    toast({
      title: "Doctor Added",
      description: `${doctor.name} has been successfully registered with ID ${doctor.id}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'on-leave': return 'secondary';
      case 'inactive': return 'destructive';
      default: return 'outline';
    }
  };

  const updateDoctorStatus = (doctorId: string, newStatus: Doctor['status']) => {
    setDoctors(doctors.map(doc => 
      doc.id === doctorId ? { ...doc, status: newStatus } : doc
    ));
    
    toast({
      title: "Status Updated",
      description: `Doctor status changed to ${newStatus}`,
    });
  };

  const handleDeleteDoctor = (doctorId: string) => {
    setDoctors(doctors.filter(d => d.id !== doctorId));
    toast({
      title: "Doctor Removed",
      description: `Doctor ${doctorId} has been removed from the system`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Doctor Management</h2>
          <p className="text-muted-foreground">Manage doctor profiles, schedules, and availability</p>
        </div>
        <Dialog open={showAddDoctor} onOpenChange={setShowAddDoctor}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Add New Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Doctor</DialogTitle>
              <DialogDescription>Register a new doctor in the system</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={newDoctor.name || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, name: e.target.value})}
                  placeholder="Dr. John Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={newDoctor.email || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, email: e.target.value})}
                  placeholder="doctor@hospital.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={newDoctor.phone || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, phone: e.target.value})}
                  placeholder="+1-555-0123"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization *</Label>
                <Input
                  id="specialization"
                  value={newDoctor.specialization || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, specialization: e.target.value})}
                  placeholder="Cardiologist"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department *</Label>
                <Select onValueChange={(value) => setNewDoctor({...newDoctor, department: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="qualification">Qualification *</Label>
                <Input
                  id="qualification"
                  value={newDoctor.qualification || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, qualification: e.target.value})}
                  placeholder="MBBS, MD"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Experience (Years) *</Label>
                <Input
                  id="experience"
                  type="number"
                  value={newDoctor.experience || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, experience: parseInt(e.target.value)})}
                  placeholder="5"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseNumber">License Number *</Label>
                <Input
                  id="licenseNumber"
                  value={newDoctor.licenseNumber || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, licenseNumber: e.target.value})}
                  placeholder="MED-12345"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="consultationFee">Consultation Fee ($)</Label>
                <Input
                  id="consultationFee"
                  type="number"
                  value={newDoctor.consultationFee || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, consultationFee: parseInt(e.target.value)})}
                  placeholder="100"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact</Label>
                <Input
                  id="emergencyContact"
                  value={newDoctor.emergencyContact || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, emergencyContact: e.target.value})}
                  placeholder="Name - Phone Number"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={newDoctor.address || ''}
                  onChange={(e) => setNewDoctor({...newDoctor, address: e.target.value})}
                  placeholder="Enter full address"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAddDoctor(false)}>Cancel</Button>
              <Button onClick={handleAddDoctor}>Add Doctor</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <User className="h-8 w-8 text-medical-blue mr-4" />
            <div>
              <p className="text-2xl font-bold">{doctors.filter(d => d.status === 'active').length}</p>
              <p className="text-sm text-muted-foreground">Active Doctors</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-medical-green mr-4" />
            <div>
              <p className="text-2xl font-bold">{doctors.filter(d => d.status === 'on-leave').length}</p>
              <p className="text-sm text-muted-foreground">On Leave</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <Stethoscope className="h-8 w-8 text-medical-orange mr-4" />
            <div>
              <p className="text-2xl font-bold">{departments.length}</p>
              <p className="text-sm text-muted-foreground">Departments</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <Award className="h-8 w-8 text-purple-600 mr-4" />
            <div>
              <p className="text-2xl font-bold">{(doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1)}</p>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Doctor Directory</CardTitle>
              <CardDescription>Manage doctor profiles and information</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search doctors..."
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
                <TableHead>Doctor</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Today's Appointments</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDoctors.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{doctor.name}</p>
                      <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                      <p className="text-xs text-muted-foreground">{doctor.id}</p>
                    </div>
                  </TableCell>
                  <TableCell>{doctor.department}</TableCell>
                  <TableCell>{doctor.experience} years</TableCell>
                  <TableCell>{doctor.todayAppointments}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Award className="h-4 w-4 text-yellow-500 mr-1" />
                      {doctor.rating.toFixed(1)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(doctor.status)}>
                      {doctor.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedDoctor(doctor)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Select onValueChange={(value: Doctor['status']) => updateDoctorStatus(doctor.id, value)}>
                        <SelectTrigger className="w-24 h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="on-leave">On Leave</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Doctor Details Dialog */}
      <Dialog open={!!selectedDoctor} onOpenChange={() => setSelectedDoctor(null)}>
        <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
          {selectedDoctor && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <Stethoscope className="h-5 w-5 mr-2" />
                  {selectedDoctor.name} - {selectedDoctor.id}
                </DialogTitle>
                <DialogDescription>Complete doctor profile and schedule information</DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="schedule">Schedule</TabsTrigger>
                  <TabsTrigger value="stats">Statistics</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                
                <TabsContent value="profile" className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Personal Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedDoctor.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedDoctor.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedDoctor.email}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                          <span className="text-sm">{selectedDoctor.address}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>Joined: {selectedDoctor.dateOfJoining}</span>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Professional Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <span className="font-medium">Specialization: </span>
                          {selectedDoctor.specialization}
                        </div>
                        <div>
                          <span className="font-medium">Department: </span>
                          <Badge variant="outline">{selectedDoctor.department}</Badge>
                        </div>
                        <div>
                          <span className="font-medium">Qualification: </span>
                          {selectedDoctor.qualification}
                        </div>
                        <div>
                          <span className="font-medium">Experience: </span>
                          {selectedDoctor.experience} years
                        </div>
                        <div>
                          <span className="font-medium">License: </span>
                          {selectedDoctor.licenseNumber}
                        </div>
                        <div>
                          <span className="font-medium">Consultation Fee: </span>
                          ${selectedDoctor.consultationFee}
                        </div>
                        <div>
                          <span className="font-medium">Emergency Contact: </span>
                          <p className="text-sm text-muted-foreground mt-1">{selectedDoctor.emergencyContact}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="schedule" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Weekly Schedule</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(selectedDoctor.availability).map(([day, schedule]) => (
                          <div key={day} className="flex items-center justify-between p-3 bg-secondary rounded">
                            <div className="flex items-center space-x-4">
                              <span className="font-medium capitalize w-20">{day}</span>
                              <Switch checked={schedule.available} disabled />
                            </div>
                            {schedule.available ? (
                              <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>{schedule.startTime} - {schedule.endTime}</span>
                              </div>
                            ) : (
                              <span className="text-muted-foreground">Not Available</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="stats" className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="flex items-center p-6">
                        <User className="h-8 w-8 text-medical-blue mr-4" />
                        <div>
                          <p className="text-2xl font-bold">{selectedDoctor.totalPatients}</p>
                          <p className="text-sm text-muted-foreground">Total Patients</p>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="flex items-center p-6">
                        <Calendar className="h-8 w-8 text-medical-green mr-4" />
                        <div>
                          <p className="text-2xl font-bold">{selectedDoctor.todayAppointments}</p>
                          <p className="text-sm text-muted-foreground">Today's Appointments</p>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="flex items-center p-6">
                        <Award className="h-8 w-8 text-yellow-500 mr-4" />
                        <div>
                          <p className="text-2xl font-bold">{selectedDoctor.rating.toFixed(1)}</p>
                          <p className="text-sm text-muted-foreground">Patient Rating</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="settings">
                  <Card>
                    <CardHeader>
                      <CardTitle>Doctor Settings</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">Doctor settings and preferences will be displayed here.</p>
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

export default DoctorManagement;