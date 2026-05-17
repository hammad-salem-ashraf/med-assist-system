import { useState } from 'react';
import { Building2, MapPin, Users, TrendingUp, Plus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface Branch {
  id: string;
  name: string;
  city: string;
  type: 'HQ' | 'Branch';
  beds: number;
  staff: number;
  occupancy: number;
  revenue: number;
}

const initial: Branch[] = [
  { id: 'H-001', name: 'SmartCare Central', city: 'New York', type: 'HQ', beds: 480, staff: 620, occupancy: 82, revenue: 1240000 },
  { id: 'H-002', name: 'SmartCare West', city: 'Los Angeles', type: 'Branch', beds: 220, staff: 280, occupancy: 76, revenue: 680000 },
  { id: 'H-003', name: 'SmartCare South', city: 'Houston', type: 'Branch', beds: 180, staff: 210, occupancy: 71, revenue: 520000 },
  { id: 'H-004', name: 'SmartCare North', city: 'Chicago', type: 'Branch', beds: 240, staff: 300, occupancy: 88, revenue: 740000 },
];

const MultiHospital = () => {
  const [branches, setBranches] = useState<Branch[]>(initial);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Partial<Branch>>({});
  const { toast } = useToast();

  const totalBeds = branches.reduce((s, b) => s + b.beds, 0);
  const totalStaff = branches.reduce((s, b) => s + b.staff, 0);
  const totalRevenue = branches.reduce((s, b) => s + b.revenue, 0);

  const handleAdd = () => {
    if (!form.name || !form.city) {
      toast({ title: 'Validation Error', description: 'Fill required fields', variant: 'destructive' });
      return;
    }
    const b: Branch = {
      id: `H-${String(branches.length + 1).padStart(3, '0')}`,
      name: form.name!, city: form.city!, type: 'Branch',
      beds: Number(form.beds) || 100, staff: Number(form.staff) || 120,
      occupancy: 0, revenue: 0,
    };
    setBranches([...branches, b]);
    setForm({}); setOpen(false);
    toast({ title: 'Branch Added', description: `${b.name} registered` });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Multi-Hospital Network</h2>
          <p className="text-muted-foreground">Parent-Branch management & analytics</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-2" /> Add Branch</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Register New Branch</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-3 py-2">
              <div className="col-span-2"><Label>Branch Name *</Label><Input value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label>City *</Label><Input value={form.city || ''} onChange={e => setForm({ ...form, city: e.target.value })} /></div>
              <div><Label>Beds</Label><Input type="number" value={form.beds || ''} onChange={e => setForm({ ...form, beds: Number(e.target.value) })} /></div>
              <div><Label>Staff</Label><Input type="number" value={form.staff || ''} onChange={e => setForm({ ...form, staff: Number(e.target.value) })} /></div>
            </div>
            <DialogFooter><Button onClick={handleAdd}>Add Branch</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card><CardContent className="flex items-center p-6"><Building2 className="h-8 w-8 text-medical-blue mr-4" /><div><p className="text-2xl font-bold">{branches.length}</p><p className="text-sm text-muted-foreground">Hospitals</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><MapPin className="h-8 w-8 text-medical-orange mr-4" /><div><p className="text-2xl font-bold">{totalBeds}</p><p className="text-sm text-muted-foreground">Total Beds</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><Users className="h-8 w-8 text-medical-green mr-4" /><div><p className="text-2xl font-bold">{totalStaff}</p><p className="text-sm text-muted-foreground">Total Staff</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><TrendingUp className="h-8 w-8 text-purple-600 mr-4" /><div><p className="text-2xl font-bold">${(totalRevenue / 1000000).toFixed(1)}M</p><p className="text-sm text-muted-foreground">Network Revenue</p></div></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>All Branches</CardTitle><CardDescription>Centralized view across the network</CardDescription></CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Name</TableHead><TableHead>City</TableHead><TableHead>Type</TableHead><TableHead>Beds</TableHead><TableHead>Staff</TableHead><TableHead>Occupancy</TableHead><TableHead>Revenue</TableHead></TableRow></TableHeader>
            <TableBody>
              {branches.map(b => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono">{b.id}</TableCell>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell>{b.city}</TableCell>
                  <TableCell><Badge variant={b.type === 'HQ' ? 'default' : 'secondary'}>{b.type}</Badge></TableCell>
                  <TableCell>{b.beds}</TableCell>
                  <TableCell>{b.staff}</TableCell>
                  <TableCell><div className="flex items-center gap-2"><Progress value={b.occupancy} className="w-20" /><span className="text-xs">{b.occupancy}%</span></div></TableCell>
                  <TableCell>${b.revenue.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default MultiHospital;
