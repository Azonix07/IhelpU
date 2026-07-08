'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, Clock, CheckCircle2, ArrowRight, Loader2, Inbox } from 'lucide-react';
import { useAuth } from '@/components/auth/SessionProvider';
import { STATUS_LABELS, STATUS_TONE, typeLabel, type RequestStatus } from '@/lib/constants/requests';
import { cn } from '@/lib/utils';

interface Req {
  _id: string;
  requestId: string;
  type: string;
  status: string;
  createdAt: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<{ items: Req[]; stats: { total: number; inProgress: number; completed: number } } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/me/requests', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section">
      <div className="container-x max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                {user ? `Hi, ${user.name.split(' ')[0]}` : 'Dashboard'}
              </h1>
              <p className="text-muted-foreground text-sm">Track all your service requests in one place.</p>
            </div>
            <Link href="/online-services" className="btn-primary btn-sm">
              New Request <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center">
              <Loader2 className="w-5 h-5 animate-spin" /> Loading your requests…
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Package, label: 'Total Requests', value: data?.stats.total ?? 0, tone: 'text-brand-600 bg-brand-50 dark:bg-brand-950/40' },
                  { icon: Clock, label: 'In Progress', value: data?.stats.inProgress ?? 0, tone: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
                  { icon: CheckCircle2, label: 'Completed', value: data?.stats.completed ?? 0, tone: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
                ].map((stat) => (
                  <div key={stat.label} className="p-5 rounded-2xl border border-border/50 bg-card">
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', stat.tone)}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Requests */}
              <div className="rounded-2xl border border-border/50 bg-card overflow-hidden">
                <div className="p-5 border-b border-border">
                  <h2 className="font-bold">Your Requests</h2>
                </div>
                {!data || data.items.length === 0 ? (
                  <div className="py-14 px-6 text-center">
                    <Inbox className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
                    <p className="font-semibold mb-1">No requests yet</p>
                    <p className="text-sm text-muted-foreground mb-4">Apply for a service and it will appear here with live tracking.</p>
                    <Link href="/online-services" className="btn-primary btn-sm">Explore services <ArrowRight className="w-4 h-4" /></Link>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {data.items.map((req) => (
                      <Link key={req._id} href={`/track?id=${req.requestId}`} className="flex items-center gap-4 p-5 hover:bg-muted/50 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                          <Package className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm truncate">{typeLabel(req.type)}</div>
                          <div className="text-xs text-muted-foreground font-mono">{req.requestId}</div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-semibold', STATUS_TONE[req.status as RequestStatus] || 'bg-muted text-muted-foreground')}>
                            {STATUS_LABELS[req.status as RequestStatus] || req.status}
                          </span>
                          <div className="text-xs text-muted-foreground mt-1">
                            {new Date(req.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
