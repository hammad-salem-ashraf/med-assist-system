import { useState } from 'react';
import { MessageCircle, Send, X, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

interface Msg { from: 'bot' | 'user'; text: string; }

const FAQ: Array<{ keywords: string[]; answer: string }> = [
  { keywords: ['appointment', 'book', 'schedule'], answer: 'You can book an appointment from the Patient Dashboard → "Book Appointment". Choose a doctor, date, and time slot.' },
  { keywords: ['hours', 'open', 'timing'], answer: 'Our hospital operates 24/7. Outpatient consultations: 8 AM – 8 PM. Emergency services are always available.' },
  { keywords: ['emergency', 'urgent', 'ambulance'], answer: '🚨 For emergencies call our 24/7 helpline: +1-800-HOSPITAL. For ambulance dispatch, press the Emergency button on the dashboard.' },
  { keywords: ['pharmacy', 'medicine', 'order', 'drug'], answer: 'Visit the E-Pharmacy module to order medicines online with home delivery. Prescription items require Rx verification.' },
  { keywords: ['lab', 'test', 'report'], answer: 'Lab test results are available in the Laboratory module. Most reports are ready within 24 hours.' },
  { keywords: ['bill', 'payment', 'insurance'], answer: 'View invoices and pay online from the Billing module. We accept all major insurance providers.' },
  { keywords: ['doctor', 'specialist', 'specialty'], answer: 'Browse our 28+ specialists across Cardiology, Neurology, Pediatrics, Orthopedics and more under "Find a Doctor".' },
  { keywords: ['symptom', 'check', 'diagnose'], answer: 'Try our AI Symptom Checker for preliminary guidance. Always consult a doctor for diagnosis.' },
  { keywords: ['covid', 'vaccine', 'vaccination'], answer: 'Vaccination drives run Mon–Sat 9 AM–1 PM. Walk-in or pre-book a slot via Appointments.' },
  { keywords: ['address', 'location', 'where'], answer: 'We operate multiple branches. Visit the Multi-Hospital Network for the nearest location.' },
  { keywords: ['hi', 'hello', 'hey'], answer: 'Hello! 👋 I\'m MedBot. Ask me about appointments, pharmacy, lab tests, billing, or emergencies.' },
];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: 'Hi! I\'m MedBot 🤖 — how can I help you today?' },
  ]);

  const reply = (text: string) => {
    const low = text.toLowerCase();
    const match = FAQ.find(f => f.keywords.some(k => low.includes(k)));
    return match ? match.answer : "I'm not sure about that — please contact reception at +1-800-HOSPITAL or ask about appointments, pharmacy, lab, billing, or emergencies.";
  };

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { from: 'user', text: input };
    const botMsg: Msg = { from: 'bot', text: reply(input) };
    setMsgs(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  if (!open) {
    return (
      <Button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl z-50"
        size="icon"
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] flex flex-col shadow-2xl z-50 overflow-hidden">
      <div className="flex items-center justify-between p-3 bg-medical-blue text-white">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          <div>
            <p className="font-semibold text-sm">MedBot Assistant</p>
            <p className="text-xs opacity-80">Online • Replies instantly</p>
          </div>
        </div>
        <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-8 w-8" onClick={() => setOpen(false)}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-medical-blue-light/30">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-lg p-2 text-sm ${m.from === 'user' ? 'bg-medical-blue text-white' : 'bg-white border'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t flex gap-2">
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Type your question..."
        />
        <Button size="icon" onClick={send}><Send className="h-4 w-4" /></Button>
      </div>
    </Card>
  );
};

export default Chatbot;
