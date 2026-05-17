import { useState } from 'react';
import { Pill, Plus, Search, AlertTriangle, Package } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface Drug {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  expiry: string;
  supplier: string;
}

const initialDrugs: Drug[] = [
  { id: 'MED-001', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 15, price: 0.5, expiry: '2026-08-12', supplier: 'MediCorp' },
  { id: 'MED-002', name: 'Amoxicillin 250mg', category: 'Antibiotic', stock: 240, price: 1.2, expiry: '2026-12-01', supplier: 'PharmaPlus' },
  { id: 'MED-003', name: 'Ibuprofen 400mg', category: 'NSAID', stock: 88, price: 0.7, expiry: '2027-01-15', supplier: 'MediCorp' },
  { id: 'MED-004', name: 'Insulin Glargine', category: 'Hormone', stock: 32, price: 24.5, expiry: '2026-06-20', supplier: 'BioLab' },
  { id: 'MED-005', name: 'Atorvastatin 20mg', category: 'Statin', stock: 12, price: 2.1, expiry: '2026-09-30', supplier: 'PharmaPlus' },
];

const PharmacyModule = () => {
  const [drugs, setDrugs] = useState<Drug[]>(initialDrugs);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Partial<Drug>>({});
  const { toast } = useToast();

  const filtered = drugs.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = drugs.filter(d => d.stock < 20);
  const totalValue = drugs.reduce((sum, d) => sum + d.stock * d.price, 0);

  const handleAdd = () => {
    if (!form.name || !form.category || !form.stock || !form.price) {
      toast({ title: 'Validation Error', description: 'Please fill all required fields', variant: 'destructive' });
      return;
    }
    const newDrug: Drug = {
      id: `MED-${String(drugs.length + 1).padStart(3, '0')}`,
      name: form.name!,
      category: form.category!,
      stock: Number(form.stock),
      price: Number(form.price),
      expiry: form.expiry || '2027-01-01',
      supplier: form.supplier || 'Unknown',
    };
    setDrugs([...drugs, newDrug]);
    setForm({});
    setOpen(false);
    toast({ title: 'Drug Added', description: `${newDrug.name} added to inventory.` });
  };

  const dispense = (id: string) => {
    setDrugs(drugs.map(d => d.id === id ? { ...d, stock: Math.max(0, d.stock - 1) } : d));
    toast({ title: 'Dispensed', description: 'Stock updated.' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Pharmacy Management</h2>
          <p className="text-muted-foreground">Drug inventory, prescriptions & stock alerts</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" /> Add Drug</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add New Drug</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-3 py-2">
              <div className="col-span-2"><Label>Name *</Label><Input value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label>Category *</Label><Input value={form.category || ''} onChange={e => setForm({ ...form, category: e.target.value })} /></div>
              <div><Label>Supplier</Label><Input value={form.supplier || ''} onChange={e => setForm({ ...form, supplier: e.target.value })} /></div>
              <div><Label>Stock *</Label><Input type="number" value={form.stock || ''} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} /></div>
              <div><Label>Price *</Label><Input type="number" step="0.01" value={form.price || ''} onChange={e => setForm({ ...form, price: Number(e.target.value) })} /></div>
              <div className="col-span-2"><Label>Expiry Date</Label><Input type="date" value={form.expiry || ''} onChange={e => setForm({ ...form, expiry: e.target.value })} /></div>
            </div>
            <DialogFooter><Button onClick={handleAdd}>Add to Inventory</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card><CardContent className="flex items-center p-6"><Pill className="h-8 w-8 text-medical-blue mr-4" /><div><p className="text-2xl font-bold">{drugs.length}</p><p className="text-sm text-muted-foreground">Total Drugs</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><Package className="h-8 w-8 text-medical-green mr-4" /><div><p className="text-2xl font-bold">${totalValue.toFixed(0)}</p><p className="text-sm text-muted-foreground">Stock Value</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><AlertTriangle className="h-8 w-8 text-medical-red mr-4" /><div><p className="text-2xl font-bold">{lowStock.length}</p><p className="text-sm text-muted-foreground">Low Stock</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><Pill className="h-8 w-8 text-medical-orange mr-4" /><div><p className="text-2xl font-bold">42</p><p className="text-sm text-muted-foreground">Today's Sales</p></div></CardContent></Card>
      </div>

      {lowStock.length > 0 && (
        <Card className="border-medical-red">
          <CardHeader><CardTitle className="text-medical-red flex items-center"><AlertTriangle className="h-5 w-5 mr-2" /> Low Stock Alerts</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {lowStock.map(d => <Badge key={d.id} variant="destructive">{d.name} ({d.stock} left)</Badge>)}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Drug Inventory</CardTitle>
          <CardDescription>Search and manage all medications</CardDescription>
          <div className="relative pt-2"><Search className="absolute left-3 top-5 h-4 w-4 text-muted-foreground" /><Input className="pl-10" placeholder="Search drugs..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Name</TableHead><TableHead>Category</TableHead><TableHead>Stock</TableHead><TableHead>Price</TableHead><TableHead>Expiry</TableHead><TableHead>Action</TableHead></TableRow></TableHeader>
            <TableBody>
              {filtered.map(d => (
                <TableRow key={d.id}>
                  <TableCell className="font-mono">{d.id}</TableCell>
                  <TableCell className="font-medium">{d.name}</TableCell>
                  <TableCell>{d.category}</TableCell>
                  <TableCell><Badge variant={d.stock < 20 ? 'destructive' : 'secondary'}>{d.stock}</Badge></TableCell>
                  <TableCell>${d.price.toFixed(2)}</TableCell>
                  <TableCell>{d.expiry}</TableCell>
                  <TableCell><Button size="sm" variant="outline" onClick={() => dispense(d.id)}>Dispense</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default PharmacyModule;
