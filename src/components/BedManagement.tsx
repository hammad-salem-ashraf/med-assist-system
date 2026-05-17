import { useState } from 'react';
import { Bed, UserPlus, LogOut as Discharge } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface BedRec {
  id: string;
  ward: string;
  type: 'General' | 'ICU' | 'Private' | 'Emergency';
  patient: string | null;
  admittedAt: string | null;
}

const makeBeds = (): BedRec[] => {
  const wards: Array<{ ward: string; type: BedRec['type']; count: number }> = [
    { ward: 'Ward A', type: 'General', count: 12 },
    { ward: 'Ward B', type: 'General', count: 12 },
    { ward: 'ICU', type: 'ICU', count: 8 },
    { ward: 'Private', type: 'Private', count: 6 },
    { ward: 'ER', type: 'Emergency', count: 10 },
  ];
  const beds: BedRec[] = [];
  let idx = 1;
  wards.forEach(w => {
    for (let i = 0; i < w.count; i++) {
      const occupied = Math.random() < 0.7;
      beds.push({
        id: `B-${String(idx++).padStart(3, '0')}`,
        ward: w.ward, type: w.type,
        patient: occupied ? `Patient ${idx}` : null,
        admittedAt: occupied ? '2026-05-15' : null,
      });
    }
  });
  return beds;
};

const BedManagement = () => {
  const [beds, setBeds] = useState<BedRec[]>(makeBeds);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<{ patient?: string; bedId?: string }>({});
  const { toast } = useToast();

  const occupied = beds.filter(b => b.patient).length;
  const occupancy = Math.round((occupied / beds.length) * 100);
  const free = beds.filter(b => !b.patient);

  const admit = () => {
    if (!form.patient || !form.bedId) {
      toast({ title: 'Validation Error', description: 'Select patient & bed', variant: 'destructive' });
      return;
    }
    setBeds(beds.map(b => b.id === form.bedId ? { ...b, patient: form.patient!, admittedAt: new Date().toISOString().split('T')[0] } : b));
    setForm({}); setOpen(false);
    toast({ title: 'Patient Admitted', description: `Assigned to bed ${form.bedId}` });
  };

  const discharge = (id: string) => {
    setBeds(beds.map(b => b.id === id ? { ...b, patient: null, admittedAt: null } : b));
    toast({ title: 'Discharged', description: `Bed ${id} is now available` });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Bed & Ward Management</h2>
          <p className="text-muted-foreground">Real-time occupancy and admissions</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><UserPlus className="h-4 w-4 mr-2" /> Admit Patient</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Admit Patient</DialogTitle></DialogHeader>
            <div className="space-y-3 py-2">
              <div><Label>Patient Name *</Label><Input value={form.patient || ''} onChange={e => setForm({ ...form, patient: e.target.value })} /></div>
              <div><Label>Assign Bed *</Label>
                <Select value={form.bedId} onValueChange={v => setForm({ ...form, bedId: v })}>
                  <SelectTrigger><SelectValue placeholder="Available beds" /></SelectTrigger>
                  <SelectContent>
                    {free.slice(0, 20).map(b => <SelectItem key={b.id} value={b.id}>{b.id} — {b.ward} ({b.type})</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter><Button onClick={admit}>Admit</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><CardContent className="p-6"><div className="flex items-center justify-between mb-2"><span className="text-sm text-muted-foreground">Occupancy</span><Bed className="h-5 w-5 text-medical-blue" /></div><p className="text-3xl font-bold">{occupancy}%</p><Progress value={occupancy} className="mt-2" /></CardContent></Card>
        <Card><CardContent className="p-6"><p className="text-sm text-muted-foreground">Total Beds</p><p className="text-3xl font-bold">{beds.length}</p></CardContent></Card>
        <Card><CardContent className="p-6"><p className="text-sm text-muted-foreground">Available</p><p className="text-3xl font-bold text-medical-green">{free.length}</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Beds by Ward</CardTitle><CardDescription>Click occupied beds to discharge</CardDescription></CardHeader>
        <CardContent className="space-y-6">
          {['Ward A', 'Ward B', 'ICU', 'Private', 'ER'].map(ward => (
            <div key={ward}>
              <h3 className="font-semibold mb-2">{ward}</h3>
              <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-2">
                {beds.filter(b => b.ward === ward).map(b => (
                  <button
                    key={b.id}
                    onClick={() => b.patient && discharge(b.id)}
                    className={`p-2 rounded text-xs border transition ${b.patient ? 'bg-medical-red/10 border-medical-red hover:bg-medical-red/20' : 'bg-medical-green/10 border-medical-green'}`}
                    title={b.patient ? `${b.patient} — click to discharge` : 'Available'}
                  >
                    <Bed className="h-4 w-4 mx-auto mb-1" />
                    {b.id.split('-')[1]}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default BedManagement;
