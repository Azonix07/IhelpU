'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PageHero } from '@/components/ui/PageHero';
import { Search, Package, Clock, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

type Status = 'idle' | 'loading' | 'found' | 'not-found';

interface TimelineItem {
  status: string;
  message: string;
  date: string;
}

export default function TrackPage() {
  const [trackingId, setTrackingId] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<{ requestId: string; type: string; status: string; timeline: TimelineItem[] } | null>(null);

  const runTrack = useCallback(async (id: string) => {
    if (!id.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch(`/api/track?id=${encodeURIComponent(id.trim())}`);
      const json = await res.json();
      if (!res.ok || !json.found) {
        setStatus('not-found');
        setResult(null);
      } else {
        setStatus('found');
        setResult(json.data);
      }
    } catch {
      setStatus('not-found');
    }
  }, []);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    runTrack(trackingId);
  };

  // Auto-run when a tracking id is deep-linked (e.g. from the dashboard: /track?id=...)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id');
    if (id) {
      setTrackingId(id);
      runTrack(id);
    }
  }, [runTrack]);

  return (
    <>
      <PageHero
        eyebrow="Track Request"
        title="Track your service request"
        description="Enter your tracking ID to see the current status and timeline of your request."
      />

      <section className="section">
        <div className="container-x max-w-2xl">
          {/* Search form */}
          <form onSubmit={handleTrack} className="flex gap-3 mb-8">
            <input
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="input flex-1 font-mono"
              placeholder="Enter tracking ID (e.g. IHY-240901-ABCDE)"
            />
            <button type="submit" disabled={status === 'loading'} className="btn-primary shrink-0">
              {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              Track
            </button>
          </form>

          {/* Results */}
          {status === 'not-found' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 rounded-2xl border-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 text-center">
              <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
              <h4 className="font-bold mb-1">Request Not Found</h4>
              <p className="text-sm text-muted-foreground">Please check your tracking ID and try again. Contact us if you need help.</p>
            </motion.div>
          )}

          {status === 'found' && result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              {/* Status card */}
              <div className="p-6 rounded-2xl border border-border bg-card">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center">
                    <Package className="w-6 h-6 text-brand-600" />
                  </div>
                  <div>
                    <div className="font-mono text-sm text-muted-foreground">{result.requestId}</div>
                    <div className="font-bold">{result.type}</div>
                  </div>
                  <div className="ml-auto">
                    <span className="badge-soft bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">{result.status}</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="p-6 rounded-2xl border border-border bg-card">
                <h4 className="font-bold mb-4">Progress Timeline</h4>
                <div className="space-y-4">
                  {result.timeline.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i === 0 ? 'bg-emerald-500 text-white' : 'bg-muted'}`}>
                          {i === 0 ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4 text-muted-foreground" />}
                        </div>
                        {i < result.timeline.length - 1 && <div className="w-px h-full bg-border flex-1 my-1" />}
                      </div>
                      <div className="pb-4">
                        <div className="font-semibold text-sm">{item.status}</div>
                        <div className="text-xs text-muted-foreground">{item.message}</div>
                        <div className="text-xs text-muted-foreground mt-1">{item.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
