import { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface Feedback {
  id: string;
  patient: string;
  department: string;
  rating: number;
  comment: string;
  date: string;
}

const initial: Feedback[] = [
  { id: 'FB-001', patient: 'John D.', department: 'Cardiology', rating: 5, comment: 'Dr. Johnson was attentive and explained everything clearly. Excellent care.', date: '2026-05-14' },
  { id: 'FB-002', patient: 'Maria S.', department: 'Pediatrics', rating: 4, comment: 'Friendly staff, but waiting time was longer than expected.', date: '2026-05-13' },
  { id: 'FB-003', patient: 'Ahmed K.', department: 'Emergency', rating: 5, comment: 'Lifesaving service. The ER team was incredibly fast.', date: '2026-05-12' },
  { id: 'FB-004', patient: 'Linda P.', department: 'Pharmacy', rating: 4, comment: 'E-Pharmacy delivery was on time, packaging was great.', date: '2026-05-11' },
];

const DEPARTMENTS = ['General Medicine', 'Cardiology', 'Pediatrics', 'Orthopedics', 'Neurology', 'Emergency', 'Pharmacy', 'Laboratory'];

const FeedbackModule = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(initial);
  const [name, setName] = useState('');
  const [dept, setDept] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const { toast } = useToast();

  const submit = () => {
    if (!name.trim() || !dept || rating === 0 || !comment.trim()) {
      toast({ title: 'Incomplete', description: 'Please fill all fields and select a rating.', variant: 'destructive' });
      return;
    }
    const fb: Feedback = {
      id: `FB-${String(feedbacks.length + 1).padStart(3, '0')}`,
      patient: name, department: dept, rating, comment,
      date: new Date().toISOString().split('T')[0],
    };
    setFeedbacks([fb, ...feedbacks]);
    setName(''); setDept(''); setRating(0); setComment('');
    toast({ title: 'Thank you!', description: 'Your feedback helps us improve.' });
  };

  const avg = feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length;
  const five = feedbacks.filter(f => f.rating === 5).length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-medical-blue">Patient Feedback</h2>
        <p className="text-muted-foreground">Share your experience — help us improve quality of care</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><CardContent className="flex items-center p-5"><Star className="h-7 w-7 text-medical-orange mr-3" /><div><p className="text-xl font-bold">{avg.toFixed(1)}/5</p><p className="text-xs text-muted-foreground">Average Rating</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-5"><MessageSquare className="h-7 w-7 text-medical-blue mr-3" /><div><p className="text-xl font-bold">{feedbacks.length}</p><p className="text-xs text-muted-foreground">Total Reviews</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center p-5"><ThumbsUp className="h-7 w-7 text-medical-green mr-3" /><div><p className="text-xl font-bold">{Math.round((five / feedbacks.length) * 100)}%</p><p className="text-xs text-muted-foreground">5-Star Rate</p></div></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Submit Feedback</CardTitle><CardDescription>Tell us about your experience</CardDescription></CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div><Label>Your Name</Label><Input value={name} onChange={e => setName(e.target.value)} /></div>
            <div>
              <Label>Department</Label>
              <Select value={dept} onValueChange={setDept}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Rating</Label>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} type="button" onClick={() => setRating(n)} aria-label={`${n} stars`}>
                  <Star className={`h-8 w-8 ${n <= rating ? 'fill-medical-orange text-medical-orange' : 'text-muted-foreground'}`} />
                </button>
              ))}
            </div>
          </div>
          <div><Label>Comments</Label><Textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share your experience..." /></div>
          <Button onClick={submit}>Submit Feedback</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5" /> Recent Reviews</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {feedbacks.map(f => (
            <div key={f.id} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{f.patient}</span>
                  <Badge variant="outline">{f.department}</Badge>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(n => (
                    <Star key={n} className={`h-4 w-4 ${n <= f.rating ? 'fill-medical-orange text-medical-orange' : 'text-muted-foreground'}`} />
                  ))}
                  <span className="text-xs text-muted-foreground ml-2">{f.date}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{f.comment}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default FeedbackModule;
