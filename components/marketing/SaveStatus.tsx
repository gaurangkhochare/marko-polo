'use client';
import { AlertCircle, Check } from 'lucide-react';

export type SaveState = 'saved' | 'saving' | 'unsaved' | 'error';

const LABEL: Record<SaveState, string> = {
  saved: 'Saved',
  saving: 'Saving...',
  unsaved: 'Unsaved changes',
  error: 'Error',
};

export function SaveStatus({ state }: { state: SaveState }) {
  return (
    <span role="status" className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300">
      {state === 'saved' && <Check className="h-3.5 w-3.5 text-emerald-400" />}
      {state === 'saving' && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {state === 'error' && <AlertCircle className="h-3.5 w-3.5 text-red-400" />}
      {LABEL[state]}
    </span>
  );
}
