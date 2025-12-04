import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

type Inquiry = {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  project_details: string;
  budget_range?: string | null;
  timeline?: string | null;
  created_at: string;
};

export default function AdminPanel() {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Quick auth: show admin panel only when URL contains ?admin=1
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === '1') setAuthorized(true);
    } catch (err) {
      // ignore
    }
  }, []);

  const load = async () => {
    setError(null);
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('project_inquiries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200);

      if (error) throw error;
      setRows((data as Inquiry[]) || []);
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authorized) load();
  }, [authorized]);

  if (!authorized) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[min(980px,95%)] max-h-[80vh] overflow-auto p-4 bg-black/80 border border-purple-500/40 rounded-lg shadow-2xl">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold">Project Inquiries (Admin)</h3>
        <div className="flex items-center gap-2">
          <button onClick={load} className="px-3 py-1 bg-purple-600 rounded">Refresh</button>
        </div>
      </div>

      {loading && <div className="text-sm text-gray-400">Loading...</div>}
      {error && <div className="text-sm text-red-400">{error}</div>}

      {rows.length === 0 && !loading ? (
        <div className="text-sm text-gray-400">No inquiries yet.</div>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="p-3 bg-black/40 border border-purple-500/10 rounded">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="font-semibold">{r.name} <span className="text-xs text-gray-400">• {new Date(r.created_at).toLocaleString()}</span></div>
                  <div className="text-sm text-gray-300">{r.email}{r.company ? ` • ${r.company}` : ''}</div>
                </div>
                <div className="text-sm text-gray-400">{r.budget_range || '-'}</div>
              </div>
              <div className="mt-2 text-sm text-gray-200 whitespace-pre-wrap">{r.project_details}</div>
              <div className="mt-2 text-xs text-gray-500">Timeline: {r.timeline || '-'}</div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-3 text-xs text-gray-400">Tip: this admin panel is a convenience for local testing. For production, view submissions in the Supabase dashboard (Database → Table Editor → <code>project_inquiries</code>).</div>
    </div>
  );
}
