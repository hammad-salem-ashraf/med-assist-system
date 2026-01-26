import { useState } from 'react';
import { Calendar, Clock, User, Phone, MapPin, Filter, Plus, Search, Eye, Edit, X, Check } from 'lucide-react';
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

interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  duration: number;
  type: 'consultation' | 'follow-up' | 'emergency' | 'checkup';
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  reason: string;
  notes?: string;
  phone: string;
  email?: string;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  available: boolean;
}

const AppointmentSystem = () => {
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 'APT-001',
      patientId: 'PAT-001',
      patientName: 'John Doe',
      doctorId: 'DOC-001',
      doctorName: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      date: '2024-01-15',
      time: '10:30',
      duration: 30,
      type: 'consultation',
      status: 'confirmed',
      reason: 'Chest pain evaluation',
      phone: '+1-555-0123',
      email: 'john.doe@email.com'
    },
    {
      id: 'APT-002',
      patientId: 'PAT-002',
      patientName: 'Alice Johnson',
      doctorId: 'DOC-002',
      doctorName: 'Dr. Michael Chen',
      department: 'General Medicine',
      date: '2024-01-15',
      time: '14:00',
      duration: 45,
      type: 'follow-up',
      status: 'scheduled',
      reason: 'Follow-up appointment',
      phone: '+1-555-0125'
    },
    {
      id: 'APT-003',
      patientId: 'PAT-003',
      patientName: 'Robert Smith',
      doctorId: 'DOC-001',
      doctorName: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      date: '2024-01-16',
      time: '09:00',
      duration: 60,
      type: 'emergency',
      status: 'in-progress',
      reason: 'Emergency cardiac consultation',
      phone: '+1-555-0127'
    }
  ]);

  const [doctors] = useState<Doctor[]>([
    { id: 'DOC-001', name: 'Dr. Sarah Johnson', specialization: 'Cardiologist', department: 'Cardiology', available: true },
    { id: 'DOC-002', name: 'Dr. Michael Chen', specialization: 'General Physician', department: 'General Medicine', available: true },
    { id: 'DOC-003', name: 'Dr. Emily Davis', specialization: 'Pediatrician', department: 'Pediatrics', available: false },
    { id: 'DOC-004', name: 'Dr. James Wilson', specialization: 'Orthopedic Surgeon', department: 'Orthopedics', available: true }
  ]);

  const [selectedDate, setSelectedDate] = useState('2024-01-15');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewAppointment, setShowNewAppointment] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [newAppointment, setNewAppointment] = useState<Partial<Appointment>>({});

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || appointment.status === filterStatus;
    const matchesDate = appointment.date === selectedDate;
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'default';
      case 'scheduled': return 'secondary';
      case 'in-progress': return 'default';
      case 'completed': return 'default';
      case 'cancelled': return 'destructive';
      case 'no-show': return 'destructive';
      default: return 'outline';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'emergency': return 'destructive';
      case 'consultation': return 'default';
      case 'follow-up': return 'secondary';
      case 'checkup': return 'outline';
      default: return 'outline';
    }
  };

  const handleNewAppointment = () => {
    // Validate required fields
    if (!newAppointment.patientName || !newAppointment.phone || !newAppointment.doctorId || 
        !newAppointment.type || !newAppointment.date || !newAppointment.time || !newAppointment.reason) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const appointment: Appointment = {
      ...newAppointment,
      id: `APT-${String(appointments.length + 1).padStart(3, '0')}`,
      status: 'scheduled',
      duration: newAppointment.duration || 30
    } as Appointment;
    
    setAppointments([...appointments, appointment]);
    setNewAppointment({});
    setShowNewAppointment(false);
    
    toast({
      title: "Appointment Scheduled",
      description: `Appointment ${appointment.id} scheduled for ${appointment.date} at ${appointment.time}`,
    });
  };

  const updateAppointmentStatus = (appointmentId: string, newStatus: Appointment['status']) => {
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId ? { ...apt, status: newStatus } : apt
    ));
    
    toast({
      title: "Status Updated",
      description: `Appointment ${appointmentId} status changed to ${newStatus}`,
    });
  };

  const cancelAppointment = (appointmentId: string) => {
    updateAppointmentStatus(appointmentId, 'cancelled');
  };

  const confirmAppointment = (appointmentId: string) => {
    updateAppointmentStatus(appointmentId, 'confirmed');
  };

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Appointment Management</h2>
          <p className="text-muted-foreground">Schedule and manage patient appointments</p>
        </div>
        <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Schedule New Appointment</DialogTitle>
              <DialogDescription>Book a new appointment for a patient</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  value={newAppointment.patientName || ''}
                  onChange={(e) => setNewAppointment({...newAppointment, patientName: e.target.value})}
                  placeholder="Enter patient name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientId">Patient ID</Label>
                <Input
                  id="patientId"
                  value={newAppointment.patientId || ''}
                  onChange={(e) => setNewAppointment({...newAppointment, patientId: e.target.value})}
                  placeholder="PAT-XXX"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={newAppointment.phone || ''}
                  onChange={(e) => setNewAppointment({...newAppointment, phone: e.target.value})}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newAppointment.email || ''}
                  onChange={(e) => setNewAppointment({...newAppointment, email: e.target.value})}
                  placeholder="Enter email address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doctor">Doctor *</Label>
                <Select onValueChange={(value) => {
                  const doctor = doctors.find(d => d.id === value);
                  setNewAppointment({
                    ...newAppointment, 
                    doctorId: value,
                    doctorName: doctor?.name,
                    department: doctor?.department
                  });
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.filter(d => d.available).map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Appointment Type *</Label>
                <Select onValueChange={(value: Appointment['type']) => setNewAppointment({...newAppointment, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consultation">Consultation</SelectItem>
                    <SelectItem value="follow-up">Follow-up</SelectItem>
                    <SelectItem value="checkup">Checkup</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={newAppointment.date || ''}
                  onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time *</Label>
                <Select onValueChange={(value) => setNewAppointment({...newAppointment, time: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Select onValueChange={(value) => setNewAppointment({...newAppointment, duration: parseInt(value)})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="45">45 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="reason">Reason for Visit *</Label>
                <Textarea
                  id="reason"
                  value={newAppointment.reason || ''}
                  onChange={(e) => setNewAppointment({...newAppointment, reason: e.target.value})}
                  placeholder="Describe the reason for the appointment"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={newAppointment.notes || ''}
                  onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
                  placeholder="Any additional notes or special instructions"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowNewAppointment(false)}>Cancel</Button>
              <Button onClick={handleNewAppointment}>Schedule Appointment</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Calendar className="h-8 w-8 text-medical-blue mr-4" />
            <div>
              <p className="text-2xl font-bold">{appointments.filter(a => a.date === selectedDate).length}</p>
              <p className="text-sm text-muted-foreground">Today's Appointments</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-medical-green mr-4" />
            <div>
              <p className="text-2xl font-bold">{appointments.filter(a => a.status === 'confirmed').length}</p>
              <p className="text-sm text-muted-foreground">Confirmed</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <User className="h-8 w-8 text-medical-orange mr-4" />
            <div>
              <p className="text-2xl font-bold">{appointments.filter(a => a.status === 'in-progress').length}</p>
              <p className="text-sm text-muted-foreground">In Progress</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <X className="h-8 w-8 text-medical-red mr-4" />
            <div>
              <p className="text-2xl font-bold">{appointments.filter(a => a.status === 'cancelled').length}</p>
              <p className="text-sm text-muted-foreground">Cancelled</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Appointment Schedule</CardTitle>
              <CardDescription>Manage daily appointments and scheduling</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-40"
              />
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search appointments..."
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
                <TableHead>Time</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAppointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                      {appointment.time}
                      <span className="text-xs text-muted-foreground ml-2">
                        ({appointment.duration}min)
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{appointment.patientName}</p>
                      <p className="text-sm text-muted-foreground">{appointment.patientId}</p>
                    </div>
                  </TableCell>
                  <TableCell>{appointment.doctorName}</TableCell>
                  <TableCell>{appointment.department}</TableCell>
                  <TableCell>
                    <Badge variant={getTypeColor(appointment.type)}>
                      {appointment.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 mr-1" />
                        {appointment.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedAppointment(appointment)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                      {appointment.status === 'scheduled' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                        >
                          Confirm
                        </Button>
                      )}
                      {appointment.status === 'confirmed' && (
                        <Button 
                          size="sm" 
                          onClick={() => updateAppointmentStatus(appointment.id, 'in-progress')}
                        >
                          Start
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Appointment Details Dialog */}
      <Dialog open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
        <DialogContent className="max-w-2xl">
          {selectedAppointment && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Appointment Details - {selectedAppointment.id}
                </DialogTitle>
                <DialogDescription>Complete appointment information</DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Patient Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <span className="font-medium">Name: </span>
                        {selectedAppointment.patientName}
                      </div>
                      <div>
                        <span className="font-medium">Patient ID: </span>
                        {selectedAppointment.patientId}
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        {selectedAppointment.phone}
                      </div>
                      {selectedAppointment.email && (
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-2" />
                          {selectedAppointment.email}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
                
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Appointment Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <span className="font-medium">Doctor: </span>
                        {selectedAppointment.doctorName}
                      </div>
                      <div>
                        <span className="font-medium">Department: </span>
                        {selectedAppointment.department}
                      </div>
                      <div>
                        <span className="font-medium">Date & Time: </span>
                        {selectedAppointment.date} at {selectedAppointment.time}
                      </div>
                      <div>
                        <span className="font-medium">Duration: </span>
                        {selectedAppointment.duration} minutes
                      </div>
                      <div>
                        <span className="font-medium">Type: </span>
                        <Badge variant={getTypeColor(selectedAppointment.type)} className="ml-2">
                          {selectedAppointment.type}
                        </Badge>
                      </div>
                      <div>
                        <span className="font-medium">Status: </span>
                        <Badge variant={getStatusColor(selectedAppointment.status)} className="ml-2">
                          {selectedAppointment.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Reason for Visit</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{selectedAppointment.reason}</p>
                  {selectedAppointment.notes && (
                    <div className="mt-4">
                      <span className="font-medium">Notes: </span>
                      <p className="text-sm text-muted-foreground mt-1">{selectedAppointment.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setSelectedAppointment(null)}>Close</Button>
                <Button variant="outline">Reschedule</Button>
                <Button variant="destructive">Cancel Appointment</Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AppointmentSystem;