import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import type { Doc, Id } from "@/convex/_generated/dataModel.d.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar, Phone, Mail, Users, MessageSquare,
  ChevronDown, Trash2, ExternalLink, Tag, StickyNote,
  LayoutDashboard, LogOut, Eye, EyeOff, Lock,
} from "lucide-react";
import { format } from "date-fns";

// ── Access code (change this to whatever Thea wants) ──────────────────────────
const ADMIN_CODE = "thea2025";
const SESSION_KEY = "ebt_admin_auth";

// ── Types ──────────────────────────────────────────────────────────────────
type QuoteStatus = "new" | "in_progress" | "quoted" | "booked" | "closed";
type StatusFilter = QuoteStatus | "all";

const STATUS_OPTIONS: { value: QuoteStatus; label: string; color: string }[] = [
  { value: "new", label: "New", color: "bg-blue-100 text-blue-800" },
  { value: "in_progress", label: "In Progress", color: "bg-amber-100 text-amber-800" },
  { value: "quoted", label: "Quoted", color: "bg-purple-100 text-purple-800" },
  { value: "booked", label: "Booked", color: "bg-green-100 text-green-800" },
  { value: "closed", label: "Closed", color: "bg-gray-100 text-gray-500" },
];

const FILTER_TABS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All Requests" },
  { value: "new", label: "New" },
  { value: "in_progress", label: "In Progress" },
  { value: "quoted", label: "Quoted" },
  { value: "booked", label: "Booked" },
  { value: "closed", label: "Closed" },
];

const WHATSAPP_NUMBER = "27823118867";

function statusStyle(status: QuoteStatus) {
  return STATUS_OPTIONS.find((s) => s.value === status)?.color ?? "bg-gray-100 text-gray-500";
}

function statusLabel(status: QuoteStatus) {
  return STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status;
}

// ── Login Screen ──────────────────────────────────────────────────────────────
function LoginScreen({ onSuccess }: { onSuccess: () => void }) {
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === ADMIN_CODE) {
      sessionStorage.setItem(SESSION_KEY, "1");
      onSuccess();
    } else {
      setError("Incorrect access code. Please try again.");
      setShaking(true);
      setCode("");
      setTimeout(() => setShaking(false), 600);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf9f7] px-6">
      <motion.div
        animate={shaking ? { x: [-10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <p className="text-xs tracking-[0.4em] uppercase text-[#7B4F3A] mb-3" style={{ fontFamily: "'Lato', sans-serif" }}>
            Events by Thea
          </p>
          <h1 className="text-4xl font-light italic text-gray-900 mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Admin Dashboard
          </h1>
          <div className="w-12 h-[1px] bg-[#7B4F3A] mx-auto mb-4" />
          <p className="text-sm text-gray-500" style={{ fontFamily: "'Lato', sans-serif" }}>
            Welcome back, Thea. Enter your access code to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name display (not editable — just for Thea) */}
          <div className="border border-gray-200 bg-white px-4 py-3 flex items-center gap-3 rounded-sm">
            <div className="w-8 h-8 rounded-full bg-[#7B4F3A] flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-medium" style={{ fontFamily: "'Cormorant Garamond', serif" }}>T</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800" style={{ fontFamily: "'Lato', sans-serif" }}>Thea</p>
              <p className="text-xs text-gray-400" style={{ fontFamily: "'Lato', sans-serif" }}>Events by Thea — Administrator</p>
            </div>
          </div>

          {/* Code input */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type={showCode ? "text" : "password"}
              value={code}
              onChange={(e) => { setCode(e.target.value); setError(""); }}
              placeholder="Enter access code"
              autoComplete="off"
              className="w-full border border-gray-200 bg-white px-4 py-3 pl-11 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#7B4F3A] transition-colors rounded-sm"
              style={{ fontFamily: "'Lato', sans-serif" }}
            />
            <button
              type="button"
              onClick={() => setShowCode((v) => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
            >
              {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <p className="text-xs text-red-500 text-center" style={{ fontFamily: "'Lato', sans-serif" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!code}
            className="w-full bg-[#7B4F3A] text-white py-3 text-xs tracking-widest uppercase hover:bg-[#6a4232] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed rounded-sm"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Access Dashboard
          </button>
        </form>
      </motion.div>
    </div>
  );
}

// ── Quote Card ─────────────────────────────────────────────────────────────
function QuoteCard({ quote }: { quote: Doc<"quoteRequests"> }) {
  const [expanded, setExpanded] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(quote.notes ?? "");
  const updateStatus = useMutation(api.quotes.updateStatus);
  const remove = useMutation(api.quotes.remove);

  const handleStatusChange = async (status: QuoteStatus) => {
    try {
      await updateStatus({ id: quote._id, status });
      toast.success(`Status updated to "${statusLabel(status)}"`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleSaveNotes = async () => {
    try {
      await updateStatus({ id: quote._id, status: quote.status, notes: notesValue });
      setEditingNotes(false);
      toast.success("Notes saved");
    } catch {
      toast.error("Failed to save notes");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this quote request? This cannot be undone.")) return;
    try {
      await remove({ id: quote._id });
      toast.success("Quote request deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20${encodeURIComponent(quote.name)}!%20This%20is%20Thea%20from%20Events%20by%20Thea.%20I%27m%20following%20up%20on%20your%20quote%20request%20for%20your%20${encodeURIComponent(quote.eventType)}.`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-sm"
    >
      {/* Header row */}
      <div
        className="flex items-start justify-between px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <span className={`inline-block px-2 py-0.5 text-[10px] tracking-widest uppercase rounded-sm font-medium ${statusStyle(quote.status)}`}>
              {statusLabel(quote.status)}
            </span>
            <h3 className="text-base font-medium text-gray-900 truncate" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {quote.name}
            </h3>
            <span className="text-xs text-gray-400 hidden sm:block" style={{ fontFamily: "'Lato', sans-serif" }}>
              {quote.eventType}
            </span>
          </div>
          <div className="flex items-center gap-4 mt-1 flex-wrap">
            <span className="text-xs text-gray-500 flex items-center gap-1" style={{ fontFamily: "'Lato', sans-serif" }}>
              <Phone className="w-3 h-3" /> {quote.phone}
            </span>
            {quote.eventDate && (
              <span className="text-xs text-gray-500 flex items-center gap-1" style={{ fontFamily: "'Lato', sans-serif" }}>
                <Calendar className="w-3 h-3" /> {quote.eventDate}
              </span>
            )}
            {quote.budget && (
              <span className="text-xs text-gray-500" style={{ fontFamily: "'Lato', sans-serif" }}>
                {quote.budget}
              </span>
            )}
            <span className="text-xs text-gray-400" style={{ fontFamily: "'Lato', sans-serif" }}>
              {format(new Date(quote._creationTime), "d MMM yyyy, HH:mm")}
            </span>
          </div>
        </div>
        <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }} className="text-gray-400 mt-1 ml-3 flex-shrink-0">
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>
                {quote.email && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <a href={`mailto:${quote.email}`} className="hover:text-gray-900 underline underline-offset-2">{quote.email}</a>
                  </div>
                )}
                {quote.guestCount && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    {quote.guestCount} guests
                  </div>
                )}
                {quote.message && (
                  <div className="flex items-start gap-2 text-gray-600 col-span-full">
                    <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{quote.message}</p>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs tracking-widest uppercase text-gray-400 flex items-center gap-1" style={{ fontFamily: "'Lato', sans-serif" }}>
                    <StickyNote className="w-3 h-3" /> Internal Notes
                  </span>
                  {!editingNotes && (
                    <button onClick={() => setEditingNotes(true)} className="text-xs text-gray-400 hover:text-gray-700 cursor-pointer transition-colors" style={{ fontFamily: "'Lato', sans-serif" }}>
                      {quote.notes ? "Edit" : "+ Add note"}
                    </button>
                  )}
                </div>
                {editingNotes ? (
                  <div className="space-y-2">
                    <textarea
                      value={notesValue}
                      onChange={(e) => setNotesValue(e.target.value)}
                      rows={3}
                      placeholder="Add private notes about this client..."
                      className="w-full border border-gray-200 rounded-sm px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-gray-400 resize-none"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    />
                    <div className="flex gap-2">
                      <button onClick={handleSaveNotes} className="text-xs bg-gray-900 text-white px-4 py-1.5 hover:bg-gray-700 transition-colors cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                        Save
                      </button>
                      <button onClick={() => { setEditingNotes(false); setNotesValue(quote.notes ?? ""); }} className="text-xs text-gray-500 hover:text-gray-700 cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic" style={{ fontFamily: "'Lato', sans-serif" }}>
                    {quote.notes || "No notes yet."}
                  </p>
                )}
              </div>

              {/* Actions row */}
              <div className="border-t border-gray-100 pt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <select
                    value={quote.status}
                    onChange={(e) => handleStatusChange(e.target.value as QuoteStatus)}
                    className="text-xs border border-gray-200 rounded-sm px-2 py-1.5 text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs bg-[#25D366] text-white px-4 py-1.5 hover:bg-[#1da851] transition-colors cursor-pointer rounded-sm"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  <ExternalLink className="w-3 h-3" />
                  Reply on WhatsApp
                </a>

                <button
                  onClick={handleDelete}
                  className="ml-auto text-xs text-red-400 hover:text-red-600 flex items-center gap-1 cursor-pointer transition-colors"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────
function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const quotes = useQuery(api.quotes.list, { status: statusFilter });
  const counts = useQuery(api.quotes.list, { status: "all" });

  const countByStatus = (status: QuoteStatus) =>
    counts?.filter((q) => q.status === status).length ?? 0;

  return (
    <div className="min-h-screen bg-[#faf9f7]" style={{ fontFamily: "'Lato', sans-serif" }}>
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="w-5 h-5 text-[#7B4F3A]" />
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400">Events by Thea</p>
            <h1 className="text-lg font-light italic text-gray-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Quote Requests Dashboard
            </h1>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 cursor-pointer transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {STATUS_OPTIONS.map((s) => (
            <div key={s.value} className="bg-white border border-gray-200 px-4 py-3 text-center rounded-sm">
              <p className="text-2xl font-light text-gray-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {countByStatus(s.value)}
              </p>
              <p className={`text-[10px] tracking-widest uppercase mt-1 font-medium ${s.color} inline-block px-2 py-0.5 rounded-sm`}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`px-4 py-2 text-xs tracking-widest uppercase transition-all cursor-pointer rounded-sm ${
                statusFilter === tab.value
                  ? "bg-[#7B4F3A] text-white"
                  : "border border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-800"
              }`}
            >
              {tab.label}
              {tab.value !== "all" && counts && (
                <span className="ml-1.5 opacity-70">({countByStatus(tab.value as QuoteStatus)})</span>
              )}
            </button>
          ))}
        </div>

        {/* Quote list */}
        {quotes === undefined ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : quotes.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="italic" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px" }}>No quote requests yet</p>
            <p className="text-xs mt-1">When visitors submit the quote form, they'll appear here.</p>
          </div>
        ) : (
          <motion.div layout className="space-y-3">
            <AnimatePresence mode="popLayout">
              {quotes.map((q) => (
                <QuoteCard key={q._id} quote={q} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
  };

  useEffect(() => {
    const check = () => setAuthed(sessionStorage.getItem(SESSION_KEY) === "1");
    window.addEventListener("storage", check);
    return () => window.removeEventListener("storage", check);
  }, []);

  if (!authed) {
    return <LoginScreen onSuccess={() => setAuthed(true)} />;
  }

  return <Dashboard onLogout={handleLogout} />;
}
