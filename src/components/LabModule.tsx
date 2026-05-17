import { useState } from 'react';
import { TestTube, Plus, FlaskConical, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface LabTest {
  id: string;
  patient: string;
  test: string;
  doctor: string;
  status: 'pending' | 'in-progress' | 'completed';
  result?: string;
  date: string;
}

const initialTests: LabTest[] = [
  { id: 'LAB-001', patient: 'John Smith', test: 'Complete Blood Count', doctor: 'Dr. Johnson', status: 'completed', result: 'Normal', date: '2026-05-15' },
  { id: 'LAB-002', patient: 'Mary Davis', test: 'Lipid Profile', doctor: 'Dr. Chen', status: 'in-progress', date: '2026-05-17' },
  { id: 'LAB-003', patient: 'Robert Lee', test: 'Blood Glucose', doctor: 'Dr. Johnson', status: 'pending', date: '2026-05-17' },
  { id: 'LAB-004', patient: 'Emma Wilson', test: 'Thyroid Panel', doctor: 'Dr. Patel', status: 'pending', date: '2026-05-17' },
];

const LabModule = () => {
  const [tests, setTests] = useState<LabTest[]>(initialTests);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Partial<LabTest>>({});
  const { toast } = useToast();

  const stats = {
    total: tests.length,
    pending: tests.filter(t => t.status === 'pending').length,
    inProgress: tests.filter(t => t.status === 'in-progress').length,
    completed: tests.filter(t => t.status === 'completed').length,
  };

  const updateStatus = (id: string, status: LabTest['status'], result?: string) => {
    setTests(tests.map(t => t.id === id ? { ...t, status, result: result || t.result } : t));
    toast({ title: 'Test Updated', description: `Status changed to ${status}` });
  };

  const handleAdd = () => {
    if (!form.patient || !form.test || !form.doctor) {
      toast({ title: 'Validation Error', description: 'Fill all fields', variant: 'destructive' });
      return;
    }
    const t: LabTest = {
      id: `LAB-${String(tests.length + 1).padStart(3, '0')}`,
      patient: form.patient!, test: form.test!, doctor: form.doctor!,
      status: 'pending', date: new Date().toISOString().split('T')[0]
    };
    setTests([...tests, t]);
    setForm({}); setOpen(false);
    toast({ title: 'Test Ordered', description: `${t.test} for ${t.patient}` });
  };

  const statusColor = (s: string) => s === 'completed' ? 'default' : s === 'in-progress' ? 'secondary' : 'outline';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Laboratory Management</h2>
          <p className="text-muted-foreground">Test ordering, tracking & results</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-2" /> Order Test</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Order New Lab Test</DialogTitle></DialogHeader>
            <div className="space-y-3 py-2">
              <div><Label>Patient Name *</Label><Input value={form.patient || ''} onChange={e => setForm({ ...form, patient: e.target.value })} /></div>
              <div><Label>Test Type *</Label>
                <Select value={form.test} onValueChange={v => setForm({ ...form, test: v })}>
                  <SelectTrigger><SelectValue placeholder="Select test" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Complete Blood Count">Complete Blood Count</SelectItem>
                    <SelectItem value="Lipid Profile">Lipid Profile</SelectItem>
                    <SelectItem value="Blood Glucose">Blood Glucose</SelectItem>
                    <SelectItem value="Thyroid Panel">Thyroid Panel</SelectItem>
                    <SelectItem value="Liver Function">Liver Function</SelectItem>
                    <SelectItem value="Urinalysis">Urinalysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Referring Doctor *</Label><Input value={form.doctor || ''} onChange={e => setForm({ ...form, doctor: e.target.value })} /></div>
            </div>
            <DialogFooter><Button onClick={handleAdd}>Order Test</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card><CardContent className="flex items-center p-6"><TestTube className="h-8 w-8 text-medical-blue mr-4" /><div><p className="text-2xl font-bold">{stats.total}</p><p className="text-sm text-muted-foreground">Total Tests</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><Clock className="h-8 w-8 text-medical-orange mr-4" /><div><p className="text-2xl font-bold">{stats.pending}</p><p className="text-sm text-muted-foreground">Pending</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><FlaskConical className="h-8 w-8 text-medical-blue mr-4" /><div><p className="text-2xl font-bold">{stats.inProgress}</p><p className="text-sm text-muted-foreground">In Progress</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><CheckCircle2 className="h-8 w-8 text-medical-green mr-4" /><div><p className="text-2xl font-bold">{stats.completed}</p><p className="text-sm text-muted-foreground">Completed</p></div></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Lab Tests</CardTitle><CardDescription>Sample tracking and results management</CardDescription></CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Patient</TableHead><TableHead>Test</TableHead><TableHead>Doctor</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead><TableHead>Result</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {tests.map(t => (
                <TableRow key={t.id}>
                  <TableCell className="font-mono">{t.id}</TableCell>
                  <TableCell>{t.patient}</TableCell>
                  <TableCell>{t.test}</TableCell>
                  <TableCell>{t.doctor}</TableCell>
                  <TableCell>{t.date}</TableCell>
                  <TableCell><Badge variant={statusColor(t.status) as any}>{t.status}</Badge></TableCell>
                  <TableCell>{t.result || '—'}</TableCell>
                  <TableCell>
                    {t.status === 'pending' && <Button size="sm" variant="outline" onClick={() => updateStatus(t.id, 'in-progress')}>Start</Button>}
                    {t.status === 'in-progress' && <Button size="sm" onClick={() => updateStatus(t.id, 'completed', 'Normal')}>Complete</Button>}
                    {t.status === 'completed' && <Badge variant="outline">Reported</Badge>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default LabModule;
