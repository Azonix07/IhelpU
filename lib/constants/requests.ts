// Single source of truth for ServiceRequest status/type presentation.

export const REQUEST_STATUSES = ['pending', 'confirmed', 'processing', 'ready', 'delivered', 'completed'] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const STATUS_LABELS: Record<RequestStatus, string> = {
  pending: 'Received',
  confirmed: 'Confirmed',
  processing: 'Processing',
  ready: 'Ready for Pickup',
  delivered: 'Collected',
  completed: 'Completed',
};

// Timeline entry (label + default customer-facing message) written when a status is set.
export const STATUS_TIMELINE: Record<RequestStatus, { label: string; message: string }> = {
  pending: { label: 'Request Received', message: 'We received your request and will confirm shortly.' },
  confirmed: { label: 'Confirmed', message: 'Your request has been confirmed and is queued for processing.' },
  processing: { label: 'Processing', message: 'We are actively working on your request.' },
  ready: { label: 'Ready for Pickup', message: 'Your request is ready — please collect it from our shop in Kodungallur.' },
  delivered: { label: 'Collected', message: 'Your request has been collected. Thank you!' },
  completed: { label: 'Completed', message: 'Your request is complete. Thank you for choosing us!' },
};

export const STATUS_TONE: Record<RequestStatus, string> = {
  pending: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  confirmed: 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300',
  processing: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
  ready: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
  delivered: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
};

export const TYPE_LABELS: Record<string, string> = {
  'number-plate': 'Fancy Number (KL-47)',
  'bus-ticket': 'Bus Ticket Booking',
  'air-ticket': 'Air Ticket Booking',
  'insurance-quote': 'Insurance Quote',
  'document-request': 'Document / Government Service',
  'bill-payment': 'Bill Payment',
  'print-order': 'Student Print Order',
  'generic-request': 'Service Request',
};

export function typeLabel(type: string): string {
  return TYPE_LABELS[type] || type.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function statusLabel(status: string): string {
  return STATUS_LABELS[status as RequestStatus] || status;
}

export function isRequestStatus(v: unknown): v is RequestStatus {
  return typeof v === 'string' && (REQUEST_STATUSES as readonly string[]).includes(v);
}
