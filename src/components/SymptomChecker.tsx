import { useState } from 'react';
import { Brain, AlertTriangle, Activity, Stethoscope } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface Condition {
  name: string;
  symptoms: string[];
  severity: 'mild' | 'moderate' | 'severe';
  specialty: string;
  advice: string;
}

const SYMPTOMS = [
  'Fever', 'Cough', 'Headache', 'Sore throat', 'Fatigue', 'Shortness of breath',
  'Chest pain', 'Nausea', 'Vomiting', 'Diarrhea', 'Body ache', 'Runny nose',
  'Dizziness', 'Rash', 'Abdominal pain', 'Loss of smell', 'Joint pain', 'Palpitations',
];

const KB: Condition[] = [
  { name: 'Common Cold', symptoms: ['Cough', 'Runny nose', 'Sore throat', 'Fatigue'], severity: 'mild', specialty: 'General Medicine', advice: 'Rest, hydration, OTC decongestants. See a doctor if symptoms persist over 7 days.' },
  { name: 'Influenza (Flu)', symptoms: ['Fever', 'Body ache', 'Fatigue', 'Cough', 'Headache'], severity: 'moderate', specialty: 'General Medicine', advice: 'Rest, fluids, antivirals if within 48h. Consult a doctor.' },
  { name: 'COVID-19 (suspected)', symptoms: ['Fever', 'Cough', 'Loss of smell', 'Shortness of breath', 'Fatigue'], severity: 'moderate', specialty: 'Pulmonology', advice: 'Isolate, test, and consult a doctor. Seek emergency care if breathing worsens.' },
  { name: 'Gastroenteritis', symptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Abdominal pain'], severity: 'moderate', specialty: 'Gastroenterology', advice: 'ORS, light diet. See a doctor if dehydration occurs.' },
  { name: 'Migraine', symptoms: ['Headache', 'Nausea', 'Dizziness'], severity: 'moderate', specialty: 'Neurology', advice: 'Dark room rest, analgesics. Neurology consult for recurrent episodes.' },
  { name: 'Possible Cardiac Event', symptoms: ['Chest pain', 'Shortness of breath', 'Palpitations', 'Dizziness'], severity: 'severe', specialty: 'Cardiology', advice: 'SEEK EMERGENCY CARE IMMEDIATELY. Call 911.' },
  { name: 'Allergic Reaction', symptoms: ['Rash', 'Runny nose', 'Shortness of breath'], severity: 'moderate', specialty: 'Allergy & Immunology', advice: 'Antihistamines. Seek ER if breathing affected.' },
  { name: 'Arthritis Flare', symptoms: ['Joint pain', 'Fatigue', 'Body ache'], severity: 'mild', specialty: 'Rheumatology', advice: 'NSAIDs, rest affected joints. Rheumatology consult.' },
];

const SymptomChecker = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [results, setResults] = useState<Array<Condition & { score: number }>>([]);
  const { toast } = useToast();

  const toggle = (s: string) => setSelected(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const analyze = () => {
    if (selected.length < 2) {
      toast({ title: 'Select symptoms', description: 'Please select at least 2 symptoms.', variant: 'destructive' });
      return;
    }
    const scored = KB.map(c => {
      const matches = c.symptoms.filter(s => selected.includes(s)).length;
      const score = Math.round((matches / c.symptoms.length) * 100);
      return { ...c, score };
    }).filter(c => c.score > 30).sort((a, b) => b.score - a.score).slice(0, 3);
    setResults(scored);
    if (scored.some(s => s.severity === 'severe')) {
      toast({ title: '⚠️ Urgent', description: 'Severe condition detected. Seek emergency care.', variant: 'destructive' });
    }
  };

  const severityColor = (s: string) => s === 'severe' ? 'destructive' : s === 'moderate' ? 'default' : 'secondary';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Brain className="h-8 w-8 text-medical-blue" />
        <div>
          <h2 className="text-3xl font-bold text-medical-blue">AI Symptom Checker</h2>
          <p className="text-muted-foreground">Get preliminary insights — not a substitute for professional diagnosis</p>
        </div>
      </div>

      <Card className="border-medical-orange/50 bg-medical-orange/5">
        <CardContent className="p-4 flex gap-3">
          <AlertTriangle className="h-5 w-5 text-medical-orange shrink-0 mt-0.5" />
          <p className="text-sm">This tool provides general guidance based on symptom patterns. Always consult a licensed healthcare professional for diagnosis and treatment.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Select your symptoms</CardTitle><CardDescription>Check all that apply</CardDescription></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {SYMPTOMS.map(s => (
              <label key={s} className="flex items-center gap-2 p-2 border rounded-lg cursor-pointer hover:bg-secondary">
                <Checkbox checked={selected.includes(s)} onCheckedChange={() => toggle(s)} />
                <span className="text-sm">{s}</span>
              </label>
            ))}
          </div>
          <div className="mt-4">
            <Textarea placeholder="Additional notes (duration, intensity, triggers)..." value={notes} onChange={e => setNotes(e.target.value)} />
          </div>
          <Button className="mt-4 w-full md:w-auto" onClick={analyze}>
            <Activity className="h-4 w-4 mr-2" /> Analyze Symptoms
          </Button>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Possible Conditions</CardTitle><CardDescription>Ranked by symptom match</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {results.map(r => (
              <div key={r.name} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{r.name}</h3>
                    <Badge variant={severityColor(r.severity) as any}>{r.severity}</Badge>
                  </div>
                  <Badge variant="outline">{r.score}% match</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{r.advice}</p>
                <div className="flex items-center gap-2 text-sm">
                  <Stethoscope className="h-4 w-4 text-medical-blue" />
                  <span className="text-medical-blue font-medium">Recommended: {r.specialty}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SymptomChecker;
