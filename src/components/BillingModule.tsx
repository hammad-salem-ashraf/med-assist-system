import { useState } from 'react';
import { DollarSign, Plus, FileText, CreditCard, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface Invoice {
  id: string;
  patient: string;
  service: string;
  amount: number;
  insurance: string;
  status: 'paid' | 'pending' | 'overdue';
  date: string;
}

const initial: Invoice[] = [
  { id: 'INV-001', patient: 'John Smith', service: 'Consultation + Lab', amount: 350, insurance: 'BlueCross', status: 'paid', date: '2026-05-14' },
  { id: 'INV-002', patient: 'Mary Davis', service: 'Surgery', amount: 4500, insurance: 'Aetna', status: 'pending', date: '2026-05-15' },
  { id: 'INV-003', patient: 'Robert Lee', service: 'Pharmacy', amount: 85, insurance: 'Self-Pay', status: 'paid', date: '2026-05-16' },
  { id: 'INV-004', patient: 'Emma Wilson', service: 'X-Ray', amount: 220, insurance: 'United', status: 'overdue', date: '2026-04-20' },
];

const BillingModule = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(initial);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Partial<Invoice>>({});
  const { toast } = useToast();

  const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  const pendingAmount = invoices.filter(i => i.status !== 'paid').reduce((s, i) => s + i.amount, 0);

  const handleAdd = () => {
    if (!form.patient || !form.service || !form.amount) {
      toast({ title: 'Validation Error', description: 'Fill required fields', variant: 'destructive' });
      return;
    }
    const inv: Invoice = {
      id: `INV-${String(invoices.length + 1).padStart(3, '0')}`,
      patient: form.patient!, service: form.service!, amount: Number(form.amount),
      insurance: form.insurance || 'Self-Pay', status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };
    setInvoices([...invoices, inv]);
    setForm({}); setOpen(false);
    toast({ title: 'Invoice Created', description: `${inv.id} for $${inv.amount}` });
  };

  const markPaid = (id: string) => {
    setInvoices(invoices.map(i => i.id === id ? { ...i, status: 'paid' } : i));
    toast({ title: 'Payment Recorded', description: 'Invoice marked as paid' });
  };

  const statusColor = (s: string) => s === 'paid' ? 'default' : s === 'overdue' ? 'destructive' : 'secondary';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">Billing & Finance</h2>
          <p className="text-muted-foreground">Invoices, payments & insurance claims</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-2" /> New Invoice</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create Invoice</DialogTitle></DialogHeader>
            <div className="space-y-3 py-2">
              <div><Label>Patient *</Label><Input value={form.patient || ''} onChange={e => setForm({ ...form, patient: e.target.value })} /></div>
              <div><Label>Service *</Label><Input value={form.service || ''} onChange={e => setForm({ ...form, service: e.target.value })} /></div>
              <div><Label>Amount (USD) *</Label><Input type="number" value={form.amount || ''} onChange={e => setForm({ ...form, amount: Number(e.target.value) })} /></div>
              <div><Label>Insurance</Label>
                <Select value={form.insurance} onValueChange={v => setForm({ ...form, insurance: v })}>
                  <SelectTrigger><SelectValue placeholder="Select insurer" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BlueCross">BlueCross</SelectItem>
                    <SelectItem value="Aetna">Aetna</SelectItem>
                    <SelectItem value="United">United</SelectItem>
                    <SelectItem value="Self-Pay">Self-Pay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter><Button onClick={handleAdd}>Create</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card><CardContent className="flex items-center p-6"><DollarSign className="h-8 w-8 text-medical-green mr-4" /><div><p className="text-2xl font-bold">${totalRevenue}</p><p className="text-sm text-muted-foreground">Total Revenue</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><CreditCard className="h-8 w-8 text-medical-orange mr-4" /><div><p className="text-2xl font-bold">${pendingAmount}</p><p className="text-sm text-muted-foreground">Pending</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><FileText className="h-8 w-8 text-medical-blue mr-4" /><div><p className="text-2xl font-bold">{invoices.length}</p><p className="text-sm text-muted-foreground">Invoices</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-6"><TrendingUp className="h-8 w-8 text-purple-600 mr-4" /><div><p className="text-2xl font-bold">+12%</p><p className="text-sm text-muted-foreground">Growth</p></div></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Invoices</CardTitle><CardDescription>All billing records</CardDescription></CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Patient</TableHead><TableHead>Service</TableHead><TableHead>Amount</TableHead><TableHead>Insurance</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead><TableHead>Action</TableHead></TableRow></TableHeader>
            <TableBody>
              {invoices.map(i => (
                <TableRow key={i.id}>
                  <TableCell className="font-mono">{i.id}</TableCell>
                  <TableCell>{i.patient}</TableCell>
                  <TableCell>{i.service}</TableCell>
                  <TableCell className="font-medium">${i.amount}</TableCell>
                  <TableCell>{i.insurance}</TableCell>
                  <TableCell>{i.date}</TableCell>
                  <TableCell><Badge variant={statusColor(i.status) as any}>{i.status}</Badge></TableCell>
                  <TableCell>{i.status !== 'paid' && <Button size="sm" onClick={() => markPaid(i.id)}>Mark Paid</Button>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default BillingModule;
