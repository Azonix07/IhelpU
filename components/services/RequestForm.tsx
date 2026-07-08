'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';

interface RequestFormProps {
  serviceType: string;
  title: string;
  fields?: Array<{ name: string; label: string; type?: string; placeholder?: string; required?: boolean; options?: string[] }>;
}

export function RequestForm({ serviceType, title, fields = [] }: RequestFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  type FieldDef = { name: string; label: string; type?: string; placeholder?: string; required?: boolean; options?: string[] };

  const defaultFields: FieldDef[] = [
    { name: 'name', label: 'Full Name', placeholder: 'Your full name', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
    { name: 'email', label: 'Email (optional)', type: 'email', placeholder: 'your@email.com' },
  ];

  const allFields: FieldDef[] = [...defaultFields, ...fields];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: serviceType, ...formData }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed');
      setSuccess(true);
      setTrackingId(json.requestId);
      toast.success('Request submitted successfully!');
    } catch {
      toast.error('Failed to submit. Please call or WhatsApp us.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center p-10 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30">
        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Request Submitted!</h3>
        <p className="text-muted-foreground mb-4">
          Your tracking ID is <span className="font-mono font-bold text-foreground">{trackingId}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          We&apos;ll contact you via WhatsApp within 30 minutes. You can track progress on our{' '}
          <a href="/track" className="text-brand-600 underline">tracking page</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-6 md:p-8 rounded-2xl border border-border/50 bg-card">
      <h4 className="font-display font-bold text-lg">{title}</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {allFields.map((field) => (
          <div key={field.name} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
            <label className="text-sm font-medium mb-1.5 block">{field.label}</label>
            {field.options ? (
              <select name={field.name} required={field.required} className="input">
                <option value="">Select...</option>
                {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea name={field.name} required={field.required} rows={3} className="input resize-none" placeholder={field.placeholder} />
            ) : (
              <input name={field.name} type={field.type || 'text'} required={field.required} className="input" placeholder={field.placeholder} />
            )}
          </div>
        ))}
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium mb-1.5 block">Additional Notes</label>
        <textarea name="notes" rows={3} className="input resize-none" placeholder="Any specific requirements..." />
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {loading ? 'Submitting...' : 'Submit Request'}
      </button>
      <p className="text-xs text-center text-muted-foreground">
        We&apos;ll confirm your request via WhatsApp within 30 minutes during business hours.
      </p>
    </form>
  );
}
