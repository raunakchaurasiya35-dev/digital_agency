"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiActivity,
  FiArrowUpRight,
  FiBriefcase,
  FiCheck,
  FiChevronDown,
  FiFileText,
  FiGlobe,
  FiImage,
  FiLayout,
  FiLogOut,
  FiMenu,
  FiMessageSquare,
  FiPlus,
  FiSearch,
  FiSettings,
  FiStar,
  FiTrash2,
  FiUploadCloud,
  FiUsers,
  FiX,
} from "react-icons/fi";

type ContentType =
  | "service"
  | "blog"
  | "review"
  | "client"
  | "project"
  | "faq"
  | "siteContent";

type ContentRecord = {
  id: string;
  type: ContentType;
  slug: string;
  data: Record<string, unknown>;
  published: boolean;
};

type LeadRecord = {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  brandUrl?: string;
  service: string;
  message?: string;
  status: "new" | "contacted" | "qualified" | "won" | "lost";
  createdAt: string;
};

type Section = "overview" | "leads" | ContentType;

const contentSections: Array<{ id: ContentType; label: string; icon: typeof FiFileText }> = [
  { id: "service", label: "Services", icon: FiBriefcase },
  { id: "blog", label: "Blog articles", icon: FiFileText },
  { id: "review", label: "Reviews", icon: FiStar },
  { id: "client", label: "Clients", icon: FiUsers },
  { id: "project", label: "Portfolio", icon: FiLayout },
  { id: "faq", label: "FAQs", icon: FiMessageSquare },
  { id: "siteContent", label: "Site content", icon: FiSettings },
];

const emptyData: Record<ContentType, Record<string, unknown>> = {
  service: {
    slug: "",
    wheelNum: 1,
    wheelLine1: "",
    wheelLine2: "",
    wheelColor: "#EF2326",
    badge: "",
    headlineDark: "",
    headlineRedItalic: "",
    shortTitle: "",
    wheelDesc: "",
    heroDescription: "",
    primaryCta: "",
    secondaryCta: "",
    image: "",
    alt: "",
    topStatValue: "",
    topStatLabel: "",
    bottomStatValue: "",
    bottomStatLabel: "",
    turnaround: "",
    deliverablesEyebrow: "",
    deliverablesHeading: "",
    deliverables: [{ title: "", desc: "", tag: "" }],
    caseStudies: [{ tag: "", title: "", result: "", desc: "", image: "" }],
    processHeading: "",
    process: [{ title: "", desc: "" }],
    bannerStats: [{ value: "", label: "", accent: "white" }],
    testimonial: { quote: "", name: "", meta: "" },
    ctaHeadlineDark: "",
    ctaHeadlineRedItalic: "",
    ctaSubcopy: "",
    ctaFormTitle: "",
    ctaSelectOptions: [""],
    ctaButtonText: "",
    tools: [""],
    faqs: [{ q: "", a: "" }],
    seoTitle: "",
    seoDescription: "",
    keywords: [""],
  },
  blog: {
    slug: "",
    title: "",
    excerpt: "",
    category: "Web & Software",
    readTime: "",
    publishedAt: "",
    publishedISO: "",
    author: "",
    authorRole: "",
    authorInitials: "",
    image: "",
    alt: "",
    featured: false,
    tags: [""],
    sections: [{ id: "section-1", heading: "", paragraphs: [""], points: [] }],
  },
  review: { name: "", role: "", service: "", quote: "", result: "", initials: "" },
  client: { name: "", industry: "", logo: "" },
  project: {
    slug: "",
    title: "",
    category: "Software",
    client: "",
    metric: "",
    description: "",
    tags: [""],
    image: "",
    alt: "",
    href: "/contact",
  },
  faq: { question: "", answer: "" },
  siteContent: { key: "", title: "", value: "" },
};

const statusStyles: Record<LeadRecord["status"], string> = {
  new: "bg-sky-50 text-sky-700",
  contacted: "bg-amber-50 text-amber-700",
  qualified: "bg-violet-50 text-violet-700",
  won: "bg-emerald-50 text-emerald-700",
  lost: "bg-slate-100 text-slate-600",
};

function recordLabel(record: ContentRecord) {
  for (const field of ["title", "name", "question", "shortTitle", "key"]) {
    const value = record.data[field];
    if (typeof value === "string" && value.trim()) return value;
  }
  return record.slug;
}

function secondaryLabel(record: ContentRecord) {
  for (const field of ["excerpt", "description", "quote", "answer", "industry", "category"]) {
    const value = record.data[field];
    if (typeof value === "string" && value.trim()) return value;
  }
  return record.slug;
}

function displayDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function formatFieldLabel(field: string) {
  const knownLabels: Record<string, string> = {
    alt: "Image description (helps accessibility)",
    authorInitials: "Author initials",
    badge: "Small label above the heading",
    bottomStatLabel: "Bottom statistic label",
    bottomStatValue: "Bottom statistic value",
    caseStudies: "Examples of previous work",
    ctaButtonText: "Contact form button text",
    ctaFormTitle: "Contact form heading",
    ctaHeadlineDark: "Contact section heading",
    ctaHeadlineRedItalic: "Highlighted contact heading",
    ctaSelectOptions: "Services shown in the contact form",
    ctaSubcopy: "Contact section description",
    deliverables: "What is included",
    deliverablesEyebrow: "Small label above this section",
    deliverablesHeading: "What is included heading",
    featured: "Feature this article",
    headlineDark: "Main heading",
    headlineRedItalic: "Highlighted heading",
    heroDescription: "Main description",
    image: "Image",
    keywords: "Search keywords",
    logo: "Logo",
    process: "Steps in the process",
    processHeading: "How it works heading",
    publishedAt: "Display date",
    publishedISO: "Publish date",
    secondaryCta: "Second button text",
    seoDescription: "Search description",
    seoTitle: "Search title",
    shortTitle: "Service name",
    topStatLabel: "Top statistic label",
    topStatValue: "Top statistic value",
    turnaround: "Delivery time",
    wheelColor: "Highlight color",
    wheelDesc: "Short service summary",
    wheelLine1: "Service menu title (line 1)",
    wheelLine2: "Service menu title (line 2)",
    wheelNum: "Display order",
    href: "Link",
    initials: "Initials",
    key: "Content name",
    slug: "Page URL name",
  };
  if (knownLabels[field]) return knownLabels[field];
  return field
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function cloneEditorValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(cloneEditorValue);
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, cloneEditorValue(child)]),
    );
  }
  return value;
}

function cloneRecord(value: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, cloneEditorValue(child)]),
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function ContentValueEditor({
  value,
  template,
  label,
  fieldKey,
  path,
  onChange,
  onUploadImage,
  uploading,
}: {
  value: unknown;
  template: unknown;
  label: string;
  fieldKey?: string;
  path: string;
  onChange: (value: unknown) => void;
  onUploadImage: (file: File, replace: (url: string) => void) => void;
  uploading: boolean;
}) {
  const fileInput = useRef<HTMLInputElement>(null);

  if (Array.isArray(value)) {
    const sample = Array.isArray(template) ? template[0] : undefined;
    const isTextList =
      value.length > 0
        ? typeof value[0] === "string"
        : typeof sample === "string";

    if (isTextList) {
      return (
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
          <textarea
            value={value.join("\n")}
            onChange={(event) => onChange(event.target.value.split(/\r?\n/))}
            rows={Math.min(Math.max(value.length, 3), 7)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm leading-6 text-slate-800 outline-none transition focus:border-[#EF2326] focus:ring-2 focus:ring-red-100"
            placeholder="Write one item per line"
          />
          <span className="mt-1 block text-xs text-slate-400">Enter each item on a new line.</span>
        </label>
      );
    }

    return (
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-800">{label}</h3>
          <button
            type="button"
            onClick={() => onChange([...value, cloneEditorValue(sample ?? "")])}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#EF2326]"
          >
            <FiPlus /> Add item
          </button>
        </div>
        {value.length === 0 ? (
          <p className="rounded-lg bg-white px-3 py-4 text-sm text-slate-500">No items yet. Choose “Add item” to add one.</p>
        ) : (
          <div className="space-y-3">
            {value.map((item, index) => (
              <div key={`${path}-${index}`} className="relative rounded-lg border border-slate-200 bg-white p-3">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-500">{label} {index + 1}</p>
                  <button
                    type="button"
                    onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
                    aria-label={`Remove ${label} ${index + 1}`}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <FiTrash2 />
                  </button>
                </div>
                <ContentValueEditor
                  value={item}
                  template={sample}
                  label={`${label} ${index + 1}`}
                  path={`${path}.${index}`}
                  onChange={(nextItem) =>
                    onChange(value.map((current, itemIndex) => itemIndex === index ? nextItem : current))
                  }
                  onUploadImage={onUploadImage}
                  uploading={uploading}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (typeof value === "object" && value !== null) {
    const record = isRecord(value) ? value : {};
    const templateRecord =
      isRecord(template)
        ? template
        : {};
    const fields = [...new Set([...Object.keys(templateRecord), ...Object.keys(record)])];

    return (
      <section className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4">
        {label !== "Content details" && <h3 className="text-sm font-bold text-slate-800">{label}</h3>}
        {fields.map((field) => (
          <ContentValueEditor
            key={`${path}.${field}`}
            value={field in record ? record[field] : templateRecord[field]}
            template={templateRecord[field]}
            label={formatFieldLabel(field)}
            fieldKey={field}
            path={`${path}.${field}`}
            onChange={(nextValue) => onChange({ ...record, [field]: nextValue })}
            onUploadImage={onUploadImage}
            uploading={uploading}
          />
        ))}
      </section>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3">
        <input
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(event.target.checked)}
          className="h-4 w-4 accent-[#EF2326]"
        />
        <span className="text-sm font-semibold text-slate-700">{label}</span>
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
        <input
          type="number"
          step="any"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition focus:border-[#EF2326] focus:ring-2 focus:ring-red-100"
        />
      </label>
    );
  }

  const stringValue = typeof value === "string" ? value : "";
  const isImage = fieldKey === "image" || fieldKey === "logo";
  const isDate = fieldKey === "publishedISO";
  const isLongText =
    stringValue.length > 100 ||
    /description|excerpt|quote|answer|paragraph|subcopy|headline|desc|heading/i.test(fieldKey ?? "");

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">{label}</label>
      {isImage && stringValue && (
        <div className="mb-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <Image
            src={stringValue}
            alt={`${label} preview`}
            width={640}
            height={360}
            unoptimized
            className="h-36 w-full object-contain"
          />
        </div>
      )}
      {isImage ? (
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={stringValue}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Image link or upload an image"
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition focus:border-[#EF2326] focus:ring-2 focus:ring-red-100"
          />
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onUploadImage(file, onChange);
              event.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInput.current?.click()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-red-200 hover:text-[#EF2326] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading ? <FiUploadCloud className="animate-pulse" /> : <FiImage />}
            {uploading ? "Uploading…" : stringValue ? "Replace image" : "Choose image"}
          </button>
        </div>
      ) : isLongText ? (
        <textarea
          value={stringValue}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm leading-6 text-slate-800 outline-none transition focus:border-[#EF2326] focus:ring-2 focus:ring-red-100"
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      ) : (
        <input
          type={isDate ? "date" : "text"}
          value={stringValue}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition focus:border-[#EF2326] focus:ring-2 focus:ring-red-100"
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      )}
      {fieldKey === "slug" && (
        <p className="mt-1 text-xs text-slate-400">This becomes part of the page address. Leave blank to use the title.</p>
      )}
      {isImage && (
        <p className="mt-1.5 text-xs text-slate-400">Choose a new image to replace the current one. It appears on the website after you save.</p>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [section, setSection] = useState<Section>("overview");
  const [records, setRecords] = useState<ContentRecord[]>([]);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<ContentRecord | null>(null);
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [published, setPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [contentResponse, leadResponse] = await Promise.all([
        fetch("/api/admin/content", { cache: "no-store" }),
        fetch("/api/admin/leads", { cache: "no-store" }),
      ]);
      const content = await contentResponse.json();
      const leadData = await leadResponse.json();
      if (!contentResponse.ok) throw new Error(content.error ?? "Could not load content.");
      if (!leadResponse.ok) throw new Error(leadData.error ?? "Could not load leads.");
      setRecords(content.records as ContentRecord[]);
      setLeads(leadData.leads as LeadRecord[]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load your dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (active) void loadData();
    }, 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [loadData]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const counts = useMemo(() => {
    const byType = Object.fromEntries(
      contentSections.map(({ id }) => [id, records.filter((record) => record.type === id).length]),
    ) as Record<ContentType, number>;
    return {
      ...byType,
      leads: leads.length,
      newLeads: leads.filter((lead) => lead.status === "new").length,
      published: records.filter((record) => record.published).length,
    };
  }, [leads, records]);

  const visibleRecords = useMemo(() => {
    if (!contentSections.some(({ id }) => id === section)) return [];
    return records
      .filter((record) => record.type === section)
      .filter((record) => {
        const searchable = `${recordLabel(record)} ${secondaryLabel(record)} ${record.slug}`.toLowerCase();
        return searchable.includes(query.trim().toLowerCase());
      });
  }, [query, records, section]);

  const visibleLeads = useMemo(
    () =>
      leads.filter((lead) =>
        `${lead.name} ${lead.phone} ${lead.email ?? ""} ${lead.service} ${lead.status}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [leads, query],
  );

  function startCreate(type: ContentType) {
    setEditing({ id: "", type, slug: "", data: emptyData[type], published: true });
    setFormData(cloneRecord(emptyData[type]));
    setPublished(true);
    setError("");
    setEditorOpen(true);
  }

  function startEdit(record: ContentRecord) {
    setEditing(record);
    setFormData(cloneRecord(record.data));
    setPublished(record.published);
    setError("");
    setEditorOpen(true);
  }

  async function saveRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch(
        editing.id ? `/api/admin/content/${editing.id}` : "/api/admin/content",
        {
          method: editing.id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            editing.id
              ? { data: formData, published }
              : { type: editing.type, data: formData, published },
          ),
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not save this record.");
      setEditorOpen(false);
      setToast(editing.id ? "Changes saved." : "Record created.");
      await loadData();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save this record.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(record: ContentRecord) {
    if (!window.confirm(`Permanently delete "${recordLabel(record)}"?`)) return;
    try {
      const response = await fetch(`/api/admin/content/${record.id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not delete the record.");
      setToast("Record deleted.");
      await loadData();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete the record.");
    }
  }

  async function updateLeadStatus(lead: LeadRecord, status: LeadRecord["status"]) {
    try {
      const response = await fetch(`/api/admin/leads/${lead._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not update lead.");
      setLeads((current) => current.map((item) => (item._id === lead._id ? result.lead : item)));
      setToast("Lead status updated.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update lead.");
    }
  }

  async function deleteLead(lead: LeadRecord) {
    if (!window.confirm(`Delete the inquiry from ${lead.name}?`)) return;
    try {
      const response = await fetch(`/api/admin/leads/${lead._id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not delete lead.");
      setLeads((current) => current.filter((item) => item._id !== lead._id));
      setToast("Lead deleted.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete lead.");
    }
  }

  async function uploadImage(file: File, replace: (url: string) => void) {
    if (!editing) return;
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Image upload failed.");
      replace(result.url);
      setToast("Image replaced. Save your changes to publish it.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function signOut() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.replace("/admin/login");
  }

  const currentTitle =
    section === "overview"
      ? "Workspace overview"
      : section === "leads"
        ? "Leads inbox"
        : contentSections.find(({ id }) => id === section)?.label ?? "Content";

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#111827]">
      {mobileNavOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[270px] flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EF2326] text-lg font-extrabold text-white shadow-[0_6px_18px_rgba(239,35,38,0.25)]">
            Y
          </span>
          <div>
            <p className="text-sm font-extrabold tracking-tight">Yash Digital</p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Admin workspace</p>
          </div>
          <button
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
            className="ml-auto rounded-lg p-2 text-slate-500 lg:hidden"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <p className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
          <SidebarButton
            active={section === "overview"}
            icon={<FiActivity />}
            label="Overview"
            onClick={() => { setSection("overview"); setMobileNavOpen(false); setQuery(""); }}
          />
          <SidebarButton
            active={section === "leads"}
            icon={<FiMessageSquare />}
            label="Leads"
            count={counts.newLeads}
            onClick={() => { setSection("leads"); setMobileNavOpen(false); setQuery(""); }}
          />

          <p className="px-3 pb-2 pt-8 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Manage website</p>
          {contentSections.map(({ id, label, icon: Icon }) => (
            <SidebarButton
              key={id}
              active={section === id}
              icon={<Icon />}
              label={label}
              count={counts[id]}
              onClick={() => { setSection(id); setMobileNavOpen(false); setQuery(""); }}
            />
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <FiGlobe className="text-base text-slate-400" /> View public website <FiArrowUpRight className="ml-auto" />
          </a>
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <FiLogOut className="text-base" /> Sign out
          </button>
          <p className="px-3 pt-3 text-[10px] text-slate-400">Private admin access</p>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[270px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 lg:hidden"
            >
              <FiMenu />
            </button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Admin / {section === "overview" ? "Home" : currentTitle}</p>
              <h1 className="mt-0.5 text-lg font-extrabold tracking-tight sm:text-xl">{currentTitle}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Database connected
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">AD</span>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8 lg:px-10">
          {error && (
            <div role="alert" className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              <span>{error}</span>
              <button onClick={() => setError("")} aria-label="Dismiss error"><FiX /></button>
            </div>
          )}

          {section === "overview" ? (
            <Overview
              counts={counts}
              leads={leads}
              records={records}
              loading={loading}
              goTo={setSection}
              openRecord={startEdit}
            />
          ) : section === "leads" ? (
            <LeadsTable
              leads={visibleLeads}
              loading={loading}
              query={query}
              setQuery={setQuery}
              updateStatus={updateLeadStatus}
              deleteLead={deleteLead}
            />
          ) : (
            <ContentTable
              type={section}
              records={visibleRecords}
              loading={loading}
              query={query}
              setQuery={setQuery}
              onCreate={() => startCreate(section)}
              onEdit={startEdit}
              onDelete={deleteRecord}
              onToggle={async (record) => {
                try {
                  const response = await fetch(`/api/admin/content/${record.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ published: !record.published }),
                  });
                  const result = await response.json();
                  if (!response.ok) throw new Error(result.error ?? "Could not update visibility.");
                  setRecords((current) => current.map((entry) => entry.id === record.id ? result.record : entry));
                  setToast(record.published ? "Record unpublished." : "Record published.");
                } catch (cause) {
                  setError(cause instanceof Error ? cause.message : "Could not update visibility.");
                }
              }}
            />
          )}
        </main>
      </div>

      {editorOpen && editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-sm sm:p-6">
          <form
            onSubmit={saveRecord}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#EF2326]">{editing.type.replace("siteContent", "site content")}</p>
                <h2 className="mt-1 text-lg font-extrabold">{editing.id ? "Edit details" : "Add new details"}</h2>
                <p className="mt-1 text-xs text-slate-500">Update the fields below. Required information is marked by the website form.</p>
              </div>
              <button type="button" onClick={() => setEditorOpen(false)} aria-label="Close editor" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><FiX /></button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-7">
              <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(event) => setPublished(event.target.checked)}
                  className="h-4 w-4 accent-[#EF2326]"
                />
                <span>
                  <span className="block text-sm font-semibold text-slate-700">Show on website</span>
                  <span className="mt-0.5 block text-xs text-slate-400">Turn this off to save it without showing it publicly.</span>
                </span>
              </label>
              <ContentValueEditor
                value={formData}
                template={{
                  ...emptyData[editing.type],
                  ...(editing.id ? editing.data : {}),
                }}
                label="Content details"
                path="content"
                onChange={(value) => {
                  if (isRecord(value)) setFormData(value);
                }}
                onUploadImage={(file, replace) => void uploadImage(file, replace)}
                uploading={uploading}
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-4 sm:px-7">
              <button type="button" onClick={() => setEditorOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" disabled={saving} className="rounded-xl bg-[#EF2326] px-5 py-2.5 text-xs font-bold text-white hover:bg-red-600 disabled:opacity-60">
                {saving ? "Saving…" : editing.id ? "Save changes" : "Create record"}
              </button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div role="status" className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl">
          <FiCheck className="text-emerald-400" /> {toast}
        </div>
      )}
    </div>
  );
}

function SidebarButton({
  active,
  icon,
  label,
  count,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  count?: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition ${
        active
          ? "bg-[#FEF2F2] text-[#C81E24]"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      <span className={`text-base ${active ? "text-[#EF2326]" : "text-slate-400"}`}>{icon}</span>
      <span className="flex-1">{label}</span>
      {count !== undefined && count > 0 && (
        <span className={`rounded-full px-2 py-0.5 text-[10px] ${active ? "bg-white text-[#C81E24]" : "bg-slate-100 text-slate-500"}`}>{count}</span>
      )}
    </button>
  );
}

function Overview({
  counts,
  leads,
  records,
  loading,
  goTo,
  openRecord,
}: {
  counts: Record<ContentType | "leads" | "newLeads" | "published", number>;
  leads: LeadRecord[];
  records: ContentRecord[];
  loading: boolean;
  goTo: (section: Section) => void;
  openRecord: (record: ContentRecord) => void;
}) {
  const cards = [
    { title: "New inquiries", value: counts.newLeads, note: `${counts.leads} total leads`, icon: FiMessageSquare, color: "bg-sky-50 text-sky-700", target: "leads" as Section },
    { title: "Published content", value: counts.published, note: "Live across the site", icon: FiGlobe, color: "bg-emerald-50 text-emerald-700", target: "siteContent" as Section },
    { title: "Services", value: counts.service, note: "Managed in your CMS", icon: FiBriefcase, color: "bg-violet-50 text-violet-700", target: "service" as Section },
    { title: "Blog articles", value: counts.blog, note: "SEO-friendly content", icon: FiFileText, color: "bg-amber-50 text-amber-700", target: "blog" as Section },
  ];

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-2xl bg-[#111827] p-6 text-white sm:p-8">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#EF2326]/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300">
              <FiActivity className="text-red-400" /> Your agency, at a glance
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">Good work starts with a clear picture.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Track incoming inquiries, keep your website content fresh, and take action from one place.</p>
          </div>
          <button onClick={() => goTo("leads")} className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#EF2326] px-4 py-3 text-xs font-bold text-white transition hover:bg-red-500">
            Open leads inbox <FiArrowUpRight />
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ title, value, note, icon: Icon, color, target }) => (
          <button key={title} onClick={() => goTo(target)} className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_4px_18px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${color}`}><Icon /></span>
              <FiArrowUpRight className="text-slate-300" />
            </div>
            <p className="mt-5 text-3xl font-extrabold tracking-tight">{loading ? "—" : value}</p>
            <p className="mt-1 text-xs font-bold text-slate-700">{title}</p>
            <p className="mt-1 text-[11px] text-slate-400">{note}</p>
          </button>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-sm font-extrabold">Latest inquiries</h3>
              <p className="mt-1 text-[11px] text-slate-400">Keep conversations moving.</p>
            </div>
            <button onClick={() => goTo("leads")} className="text-xs font-bold text-[#EF2326]">View all →</button>
          </div>
          {loading ? <LoadingRows /> : leads.length ? (
            <div className="divide-y divide-slate-100">
              {leads.slice(0, 5).map((lead) => (
                <div key={lead._id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{lead.name.slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold">{lead.name}</p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-400">{lead.service} · {displayDate(lead.createdAt)}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${statusStyles[lead.status]}`}>{lead.status}</span>
                </div>
              ))}
            </div>
          ) : <EmptyState title="No inquiries yet" body="New website contact requests will appear here." />}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4">
            <h3 className="text-sm font-extrabold">Recently updated content</h3>
            <p className="mt-1 text-[11px] text-slate-400">Jump back into your latest edits.</p>
          </div>
          {loading ? <LoadingRows /> : records.length ? (
            <div className="divide-y divide-slate-100">
              {records.slice(0, 5).map((record) => (
                <button key={record.id} onClick={() => openRecord(record)} className="flex w-full items-center gap-3 px-5 py-3.5 text-left hover:bg-slate-50">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><FiFileText /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold">{recordLabel(record)}</span>
                    <span className="mt-0.5 block text-[10px] capitalize text-slate-400">{record.type.replace("siteContent", "site content")} · {record.published ? "Published" : "Draft"}</span>
                  </span>
                  <FiArrowUpRight className="text-slate-300" />
                </button>
              ))}
            </div>
          ) : <EmptyState title="Your CMS is ready" body="Start adding services, articles, reviews and more." />}
        </div>
      </section>

      <section>
        <div className="mb-3">
          <h3 className="text-sm font-extrabold">Manage your website</h3>
          <p className="mt-1 text-xs text-slate-500">All your core website collections, one click away.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          {contentSections.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => goTo(id)} className="flex min-h-[112px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-red-200 hover:shadow-md">
              <Icon className="text-lg text-[#EF2326]" />
              <span>
                <span className="block text-xs font-bold">{label}</span>
                <span className="mt-1 block text-[10px] text-slate-400">{counts[id]} records</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function ContentTable({
  type,
  records,
  loading,
  query,
  setQuery,
  onCreate,
  onEdit,
  onDelete,
  onToggle,
}: {
  type: ContentType;
  records: ContentRecord[];
  loading: boolean;
  query: string;
  setQuery: (value: string) => void;
  onCreate: () => void;
  onEdit: (record: ContentRecord) => void;
  onDelete: (record: ContentRecord) => void;
  onToggle: (record: ContentRecord) => void;
}) {
  const title = contentSections.find(({ id }) => id === type)?.label ?? "Content";
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.025)]">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-base font-extrabold">{title}</h2>
          <p className="mt-1 text-xs text-slate-500">{records.length} matching records</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}…`} className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-red-300 sm:w-56" />
          </label>
          <button onClick={onCreate} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EF2326] px-4 py-2.5 text-xs font-bold text-white hover:bg-red-600"><FiPlus /> Add {title.replace(/s$/, "")}</button>
        </div>
      </div>
      {loading ? <LoadingRows /> : records.length ? (
        <>
          <div className="hidden grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_120px_140px] gap-4 bg-slate-50/80 px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 md:grid">
            <span>Record</span><span>Details</span><span>Visibility</span><span className="text-right">Actions</span>
          </div>
          <div className="divide-y divide-slate-100">
            {records.map((record) => (
              <div key={record.id} className="grid gap-3 px-4 py-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_120px_140px] md:items-center md:gap-4 md:px-6">
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold">{recordLabel(record)}</p>
                  <p className="mt-1 truncate font-mono text-[10px] text-slate-400">/{record.slug}</p>
                </div>
                <p className="line-clamp-2 text-xs leading-5 text-slate-500">{secondaryLabel(record)}</p>
                <button onClick={() => onToggle(record)} className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-bold ${record.published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                  {record.published ? "Published" : "Draft"}
                </button>
                <div className="flex items-center gap-2 md:justify-end">
                  <button onClick={() => onEdit(record)} className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-50">Edit</button>
                  <button onClick={() => onDelete(record)} aria-label={`Delete ${recordLabel(record)}`} className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600"><FiTrash2 /></button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : <EmptyState title="Nothing here yet" body={`Add a ${title.toLowerCase().replace(/s$/, "")} to start managing this section.`} />}
    </section>
  );
}

function LeadsTable({
  leads,
  loading,
  query,
  setQuery,
  updateStatus,
  deleteLead,
}: {
  leads: LeadRecord[];
  loading: boolean;
  query: string;
  setQuery: (value: string) => void;
  updateStatus: (lead: LeadRecord, status: LeadRecord["status"]) => void;
  deleteLead: (lead: LeadRecord) => void;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-base font-extrabold">All inquiries</h2>
          <p className="mt-1 text-xs text-slate-500">Contact form submissions are saved directly to your MongoDB inbox.</p>
        </div>
        <label className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search leads…" className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-red-300 sm:w-56" />
        </label>
      </div>
      {loading ? <LoadingRows /> : leads.length ? (
        <>
          <div className="hidden grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_150px_145px] gap-4 bg-slate-50/80 px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 lg:grid">
            <span>Contact</span><span>Service</span><span>Message</span><span>Status</span><span className="text-right">Received</span>
          </div>
          <div className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <article key={lead._id} className="grid gap-3 px-4 py-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_150px_145px] lg:items-center lg:gap-4 lg:px-6">
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold">{lead.name}</p>
                  <a href={`tel:${lead.phone}`} className="mt-1 block text-[11px] text-[#EF2326]">{lead.phone}</a>
                  {lead.email && <a href={`mailto:${lead.email}`} className="mt-0.5 block truncate text-[10px] text-slate-400">{lead.email}</a>}
                </div>
                <div className="text-xs text-slate-600">{lead.service}{lead.brandUrl && <a href={lead.brandUrl} target="_blank" rel="noreferrer" className="ml-1 inline-flex text-[#EF2326]"><FiArrowUpRight /></a>}</div>
                <p className="line-clamp-2 text-xs leading-5 text-slate-500">{lead.message || "No message provided."}</p>
                <label className="relative w-fit">
                  <select value={lead.status} onChange={(event) => void updateStatus(lead, event.target.value as LeadRecord["status"])} className={`appearance-none rounded-full py-1.5 pl-3 pr-7 text-[10px] font-bold capitalize outline-none ${statusStyles[lead.status]}`}>
                    {(["new", "contacted", "qualified", "won", "lost"] as const).map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                  <FiChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
                </label>
                <div className="flex items-center justify-between gap-2 lg:justify-end">
                  <span className="text-[10px] text-slate-400">{displayDate(lead.createdAt)}</span>
                  <button onClick={() => void deleteLead(lead)} aria-label={`Delete lead from ${lead.name}`} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><FiTrash2 /></button>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : <EmptyState title="No leads found" body={query ? "Try a different search term." : "New contact form submissions will show here."} />}
    </section>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="px-6 py-14 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><FiFileText className="text-xl" /></span>
      <h3 className="mt-4 text-sm font-extrabold">{title}</h3>
      <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">{body}</p>
    </div>
  );
}

function LoadingRows() {
  return (
    <div className="space-y-4 p-6" aria-label="Loading content">
      {Array.from({ length: 4 }, (_, index) => <div key={index} className="h-11 animate-pulse rounded-xl bg-slate-100" />)}
    </div>
  );
}
