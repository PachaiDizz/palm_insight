"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/components/AuthProvider";
import { usePlantations } from "@/lib/queries";
import {
  useOtherWorks,
  groupJobsByDate,
  jobDateKey,
  deleteOtherWork,
  restoreOtherWork,
  readDeletedBackups,
  pushDeletedBackup,
  removeDeletedBackup,
} from "@/lib/otherWorks";
import DashboardLayout from "@/components/DashboardLayout";
import JobCard from "@/components/kerja-lain/JobCard";
import JobFormDrawer from "@/components/kerja-lain/JobFormDrawer";
import BajaTripsDrawer from "@/components/kerja-lain/BajaTripsDrawer";
import JobDetailDrawer from "@/components/kerja-lain/JobDetailDrawer";
import { JOB_TYPES } from "@/components/kerja-lain/jobMeta";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Toast, { type ToastData } from "@/components/ui/Toast";
import { Input, Select } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  getStatusStyle,
  ALL_STATUS_STYLE,
} from "@/components/kerja-lain/statusStyles";
import {
  ChevronLeft,
  Plus,
  Briefcase,
  CalendarClock,
  Activity,
  CheckCircle2,
  Trash2,
  RotateCcw,
  X,
  type LucideIcon,
} from "lucide-react";
import type { OtherWork, OtherWorkStatus } from "@/types";

type Tab = "all" | "scheduled" | "running" | "completed";

function EmptyState({
  title,
  subtitle,
  onAdd,
  showAdd,
  icon: Icon = Briefcase,
}: {
  title: string;
  subtitle?: string;
  onAdd?: () => void;
  showAdd?: boolean;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
        style={{ backgroundColor: "var(--accent-subtle)", color: "var(--accent-primary)" }}
      >
        <Icon className="w-8 h-8" />
      </div>
      <p className="text-sm font-semibold uppercase text-theme">{title}</p>
      {subtitle && (
        <p className="text-xs mt-1 max-w-xs" style={{ color: "var(--text-muted)" }}>
          {subtitle}
        </p>
      )}
      {showAdd && onAdd && (
        <Button className="mt-5" onClick={onAdd}>
          <Plus className="w-4 h-4" />
          Tambah Kerja
        </Button>
      )}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="card-glow rounded-2xl p-4 sm:p-5"
          style={{ backgroundColor: "var(--bg-card)" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Skeleton className="w-10 h-10 rounded-xl" />
            <div className="flex-1">
              <Skeleton className="w-32 h-4 mb-1.5" />
              <Skeleton className="w-20 h-3" />
            </div>
            <Skeleton className="w-16 h-5 rounded-full" />
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <Skeleton className="w-full h-3" />
            <Skeleton className="w-full h-3" />
            <Skeleton className="w-full h-3" />
            <Skeleton className="w-full h-3" />
          </div>
          <Skeleton className="w-full h-2 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export default function KerjaLainPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: plantations = [], isLoading: plantationsLoading } = usePlantations(user?.id);
  const [plantationId, setPlantationId] = useState<string | null>(null);
  const selectedPlantation = useMemo(
    () => plantations.find((p) => p.id === plantationId) ?? plantations[0] ?? null,
    [plantations, plantationId]
  );

  const { data: works = [], isLoading: worksLoading, error: worksError } = useOtherWorks(
    user?.id,
    selectedPlantation?.id
  );

  const [tab, setTab] = useState<Tab>("running");
  const [filterType, setFilterType] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<OtherWork | null>(null);
  const [tripsJob, setTripsJob] = useState<OtherWork | null>(null);
  const [detailJob, setDetailJob] = useState<OtherWork | null>(null);
  const [deleting, setDeleting] = useState<OtherWork | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [backups, setBackups] = useState<OtherWork[]>(() => readDeletedBackups());
  const [toast, setToast] = useState<ToastData | null>(null);

  const scheduled = useMemo(() => works.filter((w) => w.status === "scheduled"), [works]);
  const running = useMemo(() => works.filter((w) => w.status === "running"), [works]);
  const completed = useMemo(() => works.filter((w) => w.status === "completed"), [works]);

  const passesFilters = (job: OtherWork) => {
    if (filterType !== "all" && job.type !== filterType) return false;
    const key = jobDateKey(job);
    if (fromDate && key < fromDate) return false;
    if (toDate && key > toDate) return false;
    return true;
  };

  const filteredCompleted = useMemo(
    () => completed.filter(passesFilters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [completed, filterType, fromDate, toDate]
  );
  const filteredScheduled = useMemo(
    () => scheduled.filter(passesFilters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [scheduled, filterType, fromDate, toDate]
  );
  const filteredAll = useMemo(
    () => works.filter(passesFilters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [works, filterType, fromDate, toDate]
  );

  const loading = plantationsLoading || worksLoading;
  const hasAny = works.length > 0;

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (job: OtherWork) => {
    setEditing(job);
    setFormOpen(true);
  };
  const handleSaved = (
    message: string,
    saved?: { status: OtherWorkStatus; isNew: boolean }
  ) => {
    queryClient.invalidateQueries({ queryKey: ["otherWorks"] });
    queryClient.invalidateQueries({ queryKey: ["otherWorkCounts"] });
    if (saved?.isNew) {
      // Jump straight to the tab that contains the newly saved work so it is
      // never "hidden" on another status tab.
      const nextTab: Tab =
        saved.status === "scheduled" ||
        saved.status === "running" ||
        saved.status === "completed"
          ? saved.status
          : "all";
      setTab(nextTab);
      setFilterType("all");
      setFromDate("");
      setToDate("");
    }
    setToast({ type: "success", message });
  };

  const refreshWorks = () => {
    queryClient.invalidateQueries({ queryKey: ["otherWorks"] });
    queryClient.invalidateQueries({ queryKey: ["otherWorkCounts"] });
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setDeleteBusy(true);
    try {
      await deleteOtherWork(deleting.id);
      // Keep a local backup so an accidental delete can still be undone.
      setBackups(pushDeletedBackup(deleting));
      refreshWorks();
      setToast({ type: "success", message: "Kerja dipadam" });
      setDeleting(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "GAGAL MEMADAM KERJA";
      setToast({ type: "error", message: msg.toUpperCase() });
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleRestore = async (job: OtherWork) => {
    try {
      await restoreOtherWork(job);
      setBackups(removeDeletedBackup(job.id));
      refreshWorks();
      setToast({ type: "success", message: "Kerja dipulihkan" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "GAGAL MEMULIHKAN KERJA";
      setToast({ type: "error", message: msg.toUpperCase() });
    }
  };

  const discardBackup = (id: string) => {
    setBackups(removeDeletedBackup(id));
  };

  const tabs: {
    id: Tab;
    label: string;
    count: number;
    color: string;
    bg: string;
    border: string;
    solid: string;
    dot?: boolean;
  }[] = [
    {
      id: "all",
      label: ALL_STATUS_STYLE.label,
      count: works.length,
      color: ALL_STATUS_STYLE.text,
      bg: ALL_STATUS_STYLE.bg,
      border: ALL_STATUS_STYLE.border,
      solid: ALL_STATUS_STYLE.solid,
    },
    {
      id: "scheduled",
      label: getStatusStyle("scheduled").label,
      count: scheduled.length,
      color: getStatusStyle("scheduled").text,
      bg: getStatusStyle("scheduled").bg,
      border: getStatusStyle("scheduled").border,
      solid: getStatusStyle("scheduled").solid,
    },
    {
      id: "running",
      label: getStatusStyle("running").label,
      count: running.length,
      color: getStatusStyle("running").text,
      bg: getStatusStyle("running").bg,
      border: getStatusStyle("running").border,
      solid: getStatusStyle("running").solid,
      dot: true,
    },
    {
      id: "completed",
      label: getStatusStyle("completed").label,
      count: completed.length,
      color: getStatusStyle("completed").text,
      bg: getStatusStyle("completed").bg,
      border: getStatusStyle("completed").border,
      solid: getStatusStyle("completed").solid,
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4 sm:mb-6">
          <Link
            href="/dashboard"
            aria-label="Kembali ke Dashboard"
            className="flex items-center justify-center w-10 h-10 rounded-xl border transition-colors hover:bg-[var(--hover-subtle)] shrink-0"
            style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>

          <div className="min-w-0 flex-1">
            <h1 className="page-title text-xl sm:text-2xl lg:text-3xl tracking-tight text-theme">
              KERJA-KERJA LAIN
            </h1>
            {plantations.length > 1 ? (
              <select
                aria-label="Pilih blok"
                value={selectedPlantation?.id ?? ""}
                onChange={(e) => setPlantationId(e.target.value)}
                className="mt-1 text-xs sm:text-sm bg-transparent outline-none cursor-pointer rounded-lg px-1 py-0.5 border"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border-default)",
                }}
              >
                {plantations.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.rancangan} · Block {p.block}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-xs sm:text-sm mt-1 truncate" style={{ color: "var(--text-muted)" }}>
                {selectedPlantation
                  ? `${selectedPlantation.rancangan} · Block ${selectedPlantation.block}`
                  : "—"}
              </p>
            )}
          </div>

          <Button onClick={openAdd} className="shrink-0">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Tambah Kerja</span>
            <span className="sr-only">Tambah Kerja</span>
          </Button>
        </div>

        {/* Data error (e.g. table not created yet) */}
        {worksError && (
          <div
            className="mb-3 sm:mb-4 rounded-xl border p-3 text-xs uppercase font-medium"
            style={{
              borderColor: "var(--accent-red-border)",
              backgroundColor: "var(--accent-red-light)",
              color: "var(--accent-red)",
            }}
            role="alert"
          >
            Gagal memuatkan data. Pastikan jadual `other_works` telah disediakan di
            Supabase (jalankan SQL migration).
            {worksError instanceof Error && worksError.message ? (
              <span className="block mt-1 normal-case opacity-80">{worksError.message}</span>
            ) : null}
          </div>
        )}

        {/* Recently deleted (recoverable backup) */}
        {backups.length > 0 && (
          <div
            className="mb-3 sm:mb-4 rounded-xl border p-3"
            style={{
              borderColor: "var(--accent-primary-border)",
              backgroundColor: "var(--accent-primary-light)",
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <p
                className="text-[11px] font-semibold uppercase tracking-wide"
                style={{ color: "var(--accent-primary)" }}
              >
                Kerja dipadam baru-baru ini
              </p>
            </div>
            <ul className="space-y-2">
              {backups.slice(0, 3).map((job) => (
                <li key={job.id} className="flex items-center gap-2 min-w-0">
                  <span className="text-xs text-theme truncate flex-1 min-w-0">
                    {job.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRestore(job)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-lg transition-colors hover:bg-[var(--hover-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] shrink-0"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Pulihkan
                  </button>
                  <button
                    type="button"
                    onClick={() => discardBackup(job.id)}
                    aria-label={`Buang sandaran ${job.title}`}
                    className="p-1 rounded-lg transition-colors hover:bg-[var(--hover-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] shrink-0"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tabs */}
        <div
          className="flex items-stretch gap-1 p-1 rounded-xl mb-3 sm:mb-4 overflow-x-auto"
          style={{ backgroundColor: "var(--bg-card)" }}
          role="tablist"
          aria-label="Tapis kerja"
        >
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                style={{
                  backgroundColor: active ? t.bg : "transparent",
                  color: active ? t.color : "var(--text-secondary)",
                }}
              >
                {t.dot && (
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span
                      className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                      style={{ backgroundColor: t.solid }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ backgroundColor: t.solid }}
                    />
                  </span>
                )}
                {t.label}
                <span
                  className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded-full tabular-nums"
                  style={{
                    backgroundColor: t.bg,
                    color: t.color,
                    opacity: active ? 1 : 0.75,
                  }}
                >
                  {t.count}
                </span>
                {active && (
                  <span
                    aria-hidden
                    className="absolute left-2 right-2 bottom-0 h-0.5 rounded-full"
                    style={{ backgroundColor: t.solid }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Filters (history + all) */}
        {!loading && tab !== "running" && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
            <Select
              aria-label="Tapis jenis kerja"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              containerClassName="sm:flex-1 min-w-0"
            >
              <option value="all">Semua jenis</option>
              {JOB_TYPES.map((jt) => (
                <option key={jt.value} value={jt.value}>
                  {jt.label}
                </option>
              ))}
            </Select>

            <div className="flex items-center gap-2">
              <Input
                aria-label="Dari tarikh"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                containerClassName="flex-1 min-w-0"
              />
              <span className="text-xs shrink-0" style={{ color: "var(--text-muted)" }}>
                –
              </span>
              <Input
                aria-label="Hingga tarikh"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                containerClassName="flex-1 min-w-0"
              />
            </div>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <GridSkeleton />
        ) : plantations.length === 0 ? (
          <EmptyState
            title="TIADA BLOK DIJUMPAI"
            subtitle="Tambah blok terlebih dahulu untuk merekod kerja-kerja lain."
          />
        ) : !hasAny ? (
          <EmptyState
            title="TIADA KERJA DIREKODKAN"
            subtitle="Mulakan dengan merekod kerja-kerja lain untuk blok ini."
            onAdd={openAdd}
            showAdd
          />
        ) : tab === "scheduled" ? (
          filteredScheduled.length === 0 ? (
            <EmptyState icon={CalendarClock} title="TIADA KERJA DIJADUALKAN" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {filteredScheduled.map((job) => (
                <JobCard key={job.id} job={job} onEdit={openEdit} onOpenTrips={setTripsJob} onView={setDetailJob} onDelete={setDeleting} />
              ))}
            </div>
          )
        ) : tab === "running" ? (
          running.length === 0 ? (
            <EmptyState icon={Activity} title="TIADA KERJA SEDANG BERJALAN" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {running.map((job) => (
                <JobCard key={job.id} job={job} onEdit={openEdit} onOpenTrips={setTripsJob} onView={setDetailJob} onDelete={setDeleting} />
              ))}
            </div>
          )
        ) : tab === "completed" ? (
          filteredCompleted.length === 0 ? (
            <EmptyState icon={CheckCircle2} title="BELUM ADA SEJARAH KERJA" />
          ) : (
            <div className="space-y-6">
              {groupJobsByDate(filteredCompleted).map((group) => (
                <section key={group.label}>
                  <h2
                    className="text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {group.label}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {group.items.map((job) => (
                      <JobCard key={job.id} job={job} onEdit={openEdit} onOpenTrips={setTripsJob} onView={setDetailJob} onDelete={setDeleting} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )
        ) : filteredAll.length === 0 ? (
          <EmptyState icon={Briefcase} title="TIADA KERJA DIREKODKAN" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredAll.map((job) => (
              <JobCard key={job.id} job={job} onEdit={openEdit} onOpenTrips={setTripsJob} onView={setDetailJob} onDelete={setDeleting} />
            ))}
          </div>
        )}
      </div>

      {deleting && (
        <Modal
          open
          onClose={() => (deleteBusy ? undefined : setDeleting(null))}
          title="Padam Kerja"
          size="sm"
          footer={
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setDeleting(null)}
                disabled={deleteBusy}
              >
                Batal
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={handleDelete}
                loading={deleteBusy}
              >
                <Trash2 className="w-4 h-4" />
                Padam
              </Button>
            </div>
          }
        >
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: "var(--accent-red-light)", color: "var(--accent-red)" }}
            >
              <Trash2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-theme font-medium">{deleting.title}</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                Kerja ini akan dipadam. Sandaran disimpan sebentar, jadi anda
                masih boleh memulihkannya jika tersilap.
              </p>
            </div>
          </div>
        </Modal>
      )}

      {formOpen && (
        <JobFormDrawer
          key={editing?.id ?? "new"}
          open
          onClose={() => setFormOpen(false)}
          onSaved={handleSaved}
          plantations={plantations}
          defaultPlantationId={selectedPlantation?.id}
          editing={editing}
          onToast={setToast}
        />
      )}

      {detailJob && (
        <JobDetailDrawer
          key={detailJob.id}
          job={detailJob}
          onClose={() => setDetailJob(null)}
        />
      )}

      {tripsJob && (
        <BajaTripsDrawer
          key={tripsJob.id}
          job={tripsJob}
          onClose={() => setTripsJob(null)}
        />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </DashboardLayout>
  );
}
