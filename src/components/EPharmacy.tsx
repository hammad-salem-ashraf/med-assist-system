import { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Pill, Truck, Search, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { useToast } from '@/hooks/use-toast';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  requiresRx: boolean;
  image?: string;
  description: string;
}

interface CartItem extends Product {
  qty: number;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'verified' | 'dispatched' | 'delivered';
  address: string;
  date: string;
  prescription?: string;
}

const catalog: Product[] = [
  { id: 'EP-001', name: 'Paracetamol 500mg (20 tabs)', category: 'OTC', price: 3.5, stock: 240, requiresRx: false, description: 'Pain & fever relief' },
  { id: 'EP-002', name: 'Amoxicillin 250mg (10 caps)', category: 'Antibiotic', price: 8.9, stock: 120, requiresRx: true, description: 'Bacterial infection treatment' },
  { id: 'EP-003', name: 'Vitamin D3 1000IU (60 tabs)', category: 'Supplement', price: 12.0, stock: 88, requiresRx: false, description: 'Daily immunity & bone health' },
  { id: 'EP-004', name: 'Insulin Glargine Pen', category: 'Diabetes', price: 49.5, stock: 32, requiresRx: true, description: 'Long-acting insulin' },
  { id: 'EP-005', name: 'Digital BP Monitor', category: 'Device', price: 39.0, stock: 18, requiresRx: false, description: 'Home blood pressure monitor' },
  { id: 'EP-006', name: 'Ibuprofen 400mg (15 tabs)', category: 'OTC', price: 5.2, stock: 200, requiresRx: false, description: 'Anti-inflammatory pain relief' },
  { id: 'EP-007', name: 'Atorvastatin 20mg (30 tabs)', category: 'Cardiac', price: 14.0, stock: 64, requiresRx: true, description: 'Cholesterol management' },
  { id: 'EP-008', name: 'N95 Face Mask (10 pack)', category: 'PPE', price: 9.9, stock: 300, requiresRx: false, description: 'Medical-grade protection' },
];

const EPharmacy = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [orders, setOrders] = useState<Order[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [rx, setRx] = useState('');
  const { toast } = useToast();

  const categories = ['All', ...Array.from(new Set(catalog.map(p => p.category)))];
  const filtered = catalog.filter(p =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === p.id);
      if (existing) return prev.map(i => i.id === p.id ? { ...i, qty: Math.min(i.qty + 1, p.stock) } : i);
      return [...prev, { ...p, qty: 1 }];
    });
    toast({ title: 'Added to cart', description: p.name });
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, Math.min(i.qty + delta, i.stock)) } : i));
  };

  const removeItem = (id: string) => setCart(prev => prev.filter(i => i.id !== id));

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const requiresRx = cart.some(i => i.requiresRx);

  const placeOrder = () => {
    if (!address.trim()) {
      toast({ title: 'Address required', description: 'Please enter delivery address', variant: 'destructive' });
      return;
    }
    if (requiresRx && !rx.trim()) {
      toast({ title: 'Prescription required', description: 'Upload or enter Rx details for prescription items', variant: 'destructive' });
      return;
    }
    const order: Order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      items: cart,
      total,
      status: requiresRx ? 'pending' : 'verified',
      address,
      date: new Date().toISOString().split('T')[0],
      prescription: rx || undefined,
    };
    setOrders([order, ...orders]);
    setCart([]);
    setAddress('');
    setRx('');
    setCheckoutOpen(false);
    toast({ title: 'Order placed!', description: `${order.id} — ${requiresRx ? 'Pending pharmacist verification' : 'Confirmed for dispatch'}` });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">E-Pharmacy</h2>
          <p className="text-muted-foreground">Order medicines online with home delivery</p>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button className="relative">
              <ShoppingCart className="h-4 w-4 mr-2" /> Cart
              {cart.length > 0 && <Badge className="ml-2 bg-medical-red">{cart.reduce((s, i) => s + i.qty, 0)}</Badge>}
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md flex flex-col">
            <SheetHeader><SheetTitle>Your Cart</SheetTitle></SheetHeader>
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {cart.length === 0 && <p className="text-center text-muted-foreground py-8">Cart is empty</p>}
              {cart.map(item => (
                <Card key={item.id}>
                  <CardContent className="p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">${item.price.toFixed(2)} each</p>
                        {item.requiresRx && <Badge variant="outline" className="text-xs mt-1">Rx required</Badge>}
                      </div>
                      <Button size="icon" variant="ghost" onClick={() => removeItem(item.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQty(item.id, -1)}><Minus className="h-3 w-3" /></Button>
                        <span className="w-8 text-center text-sm">{item.qty}</span>
                        <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQty(item.id, 1)}><Plus className="h-3 w-3" /></Button>
                      </div>
                      <p className="font-semibold">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {cart.length > 0 && (
              <SheetFooter className="border-t pt-4 flex-col gap-2">
                <div className="flex justify-between w-full text-lg font-bold">
                  <span>Total</span><span>${total.toFixed(2)}</span>
                </div>
                <Button className="w-full" onClick={() => setCheckoutOpen(true)}>Checkout</Button>
              </SheetFooter>
            )}
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><CardContent className="flex items-center p-5"><Pill className="h-7 w-7 text-medical-blue mr-3" /><div><p className="text-xl font-bold">{catalog.length}</p><p className="text-xs text-muted-foreground">Products</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-5"><Truck className="h-7 w-7 text-medical-green mr-3" /><div><p className="text-xl font-bold">{orders.length}</p><p className="text-xs text-muted-foreground">My Orders</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-5"><CheckCircle className="h-7 w-7 text-medical-orange mr-3" /><div><p className="text-xl font-bold">Free</p><p className="text-xs text-muted-foreground">Delivery above $25</p></div></CardContent></Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input className="pl-10" placeholder="Search medicines, devices..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <Button key={c} size="sm" variant={category === c ? 'default' : 'outline'} onClick={() => setCategory(c)}>{c}</Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map(p => (
              <Card key={p.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4 space-y-2">
                  <div className="aspect-square bg-medical-blue-light rounded flex items-center justify-center">
                    <Pill className="h-12 w-12 text-medical-blue" />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-sm leading-tight">{p.name}</p>
                    {p.requiresRx && <Badge variant="outline" className="text-xs shrink-0">Rx</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-medical-blue">${p.price.toFixed(2)}</p>
                    <Badge variant="secondary" className="text-xs">{p.stock} in stock</Badge>
                  </div>
                  <Button className="w-full" size="sm" disabled={p.stock === 0} onClick={() => addToCart(p)}>
                    <Plus className="h-4 w-4 mr-1" /> Add
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {orders.length > 0 && (
        <Card>
          <CardHeader><CardTitle>My Orders</CardTitle><CardDescription>Track your medicine deliveries</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {orders.map(o => (
              <div key={o.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{o.id}</p>
                  <p className="text-xs text-muted-foreground">{o.items.length} items • ${o.total.toFixed(2)} • {o.date}</p>
                </div>
                <Badge variant={o.status === 'delivered' ? 'default' : o.status === 'pending' ? 'secondary' : 'outline'}>{o.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Checkout</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <Label>Delivery Address *</Label>
              <Textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Street, city, postal code" />
            </div>
            {requiresRx && (
              <div>
                <Label className="text-medical-red">Prescription (Rx) Details *</Label>
                <Textarea value={rx} onChange={e => setRx(e.target.value)} placeholder="Paste prescription notes or doctor name & date" />
                <p className="text-xs text-muted-foreground mt-1">Your order will be verified by a licensed pharmacist before dispatch.</p>
              </div>
            )}
            <div className="border-t pt-3 space-y-1 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>{total >= 25 ? 'FREE' : '$3.00'}</span></div>
              <div className="flex justify-between font-bold text-base"><span>Total</span><span>${(total + (total >= 25 ? 0 : 3)).toFixed(2)}</span></div>
            </div>
          </div>
          <DialogFooter><Button onClick={placeOrder}>Place Order</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EPharmacy;
