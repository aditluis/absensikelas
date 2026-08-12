"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Search,
  Users,
  X,
  XCircle,
} from "lucide-react";

type AttendanceStatus = "belum_absen" | "hadir" | "tidak_hadir";

type Student = {
  id: number;
  name: string;
  nis: string;
  status: AttendanceStatus;
};

const initialStudents: Student[] = [
  { id: 1, name: "Ahmad Fauzan", nis: "1001", status: "belum_absen" },
  { id: 2, name: "Budi Santoso", nis: "1002", status: "belum_absen" },
  { id: 3, name: "Citra Lestari", nis: "1003", status: "belum_absen" },
  { id: 4, name: "Deni Ramadhan", nis: "1004", status: "belum_absen" },
  { id: 5, name: "Eka Putri", nis: "1005", status: "belum_absen" },
  { id: 6, name: "Fajar Maulana", nis: "1006", status: "belum_absen" },
  { id: 7, name: "Gita Permata", nis: "1007", status: "belum_absen" },
  { id: 8, name: "Hendra Wijaya", nis: "1008", status: "belum_absen" },
  { id: 9, name: "Intan Sari", nis: "1009", status: "belum_absen" },
  { id: 10, name: "Joko Pratama", nis: "1010", status: "belum_absen" },
  { id: 11, name: "Kiki Amelia", nis: "1011", status: "belum_absen" },
  { id: 12, name: "Lukman Hakim", nis: "1012", status: "belum_absen" },
];

const statusLabel: Record<AttendanceStatus, string> = {
  belum_absen: "Belum Absen",
  hadir: "Hadir",
  tidak_hadir: "Tidak Hadir",
};

export default function Home() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"semua" | AttendanceStatus>("semua");
  const [saved, setSaved] = useState(false);

  const total = students.length;

  const hadir = students.filter(
    (student) => student.status === "hadir"
  ).length;

  const tidakHadir = students.filter(
    (student) => student.status === "tidak_hadir"
  ).length;

  const belumAbsen = students.filter(
    (student) => student.status === "belum_absen"
  ).length;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.nis.includes(search);

      const matchFilter =
        filter === "semua" || student.status === filter;

      return matchSearch && matchFilter;
    });
  }, [students, search, filter]);

  const updateStatus = (
    id: number,
    status: "hadir" | "tidak_hadir"
  ) => {
    setStudents((current) =>
      current.map((student) =>
        student.id === id
          ? {
              ...student,
              status:
                student.status === status
                  ? "belum_absen"
                  : status,
            }
          : student
      )
    );

    setSaved(false);
  };

  const resetAttendance = () => {
    setStudents((current) =>
      current.map((student) => ({
        ...student,
        status: "belum_absen",
      }))
    );

    setSaved(false);
  };

  const saveAttendance = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const today = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <ClipboardCheck size={24} />
              </div>

              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Sistem Absensi Siswa
                </h1>
                <p className="text-sm text-slate-500">
                  Kelola kehadiran siswa dengan mudah
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">
              <CalendarDays size={17} />
              <span>{today}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Class Info */}
        <section className="mb-6 rounded-2xl bg-indigo-600 p-5 text-white shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-indigo-200">Kelas</p>
              <h2 className="mt-1 text-2xl font-bold">
                X RPL 1
              </h2>
            </div>

            <div className="rounded-xl bg-white/10 px-4 py-3">
              <p className="text-xs text-indigo-200">
                Progress Absensi
              </p>
              <p className="mt-1 font-semibold">
                {total - belumAbsen} dari {total} siswa
              </p>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            title="Total Siswa"
            value={total}
            icon={<Users size={22} />}
            color="blue"
          />

          <SummaryCard
            title="Hadir"
            value={hadir}
            icon={<CheckCircle2 size={22} />}
            color="green"
          />

          <SummaryCard
            title="Tidak Hadir"
            value={tidakHadir}
            icon={<XCircle size={22} />}
            color="red"
          />

          <SummaryCard
            title="Belum Absen"
            value={belumAbsen}
            icon={<ClipboardCheck size={22} />}
            color="orange"
          />
        </section>

        {/* Main Card */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Toolbar */}
          <div className="border-b border-slate-200 p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Daftar Siswa
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Tandai kehadiran setiap siswa
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                {/* Search */}
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari nama / NIS..."
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-56"
                  />
                </div>

                {/* Filter */}
                <select
                  value={filter}
                  onChange={(e) =>
                    setFilter(
                      e.target.value as
                        | "semua"
                        | AttendanceStatus
                    )
                  }
                  className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="semua">Semua Status</option>
                  <option value="hadir">Hadir</option>
                  <option value="tidak_hadir">
                    Tidak Hadir
                  </option>
                  <option value="belum_absen">
                    Belum Absen
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left">
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    No
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Siswa
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Aksi
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => (
                    <tr
                      key={student.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {(index + 1)
                          .toString()
                          .padStart(2, "0")}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
                            {student.name.charAt(0)}
                          </div>

                          <div>
                            <p className="font-medium text-slate-900">
                              {student.name}
                            </p>

                            <p className="text-xs text-slate-500">
                              NIS: {student.nis}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge
                          status={student.status}
                        />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() =>
                              updateStatus(
                                student.id,
                                "hadir"
                              )
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                              student.status === "hadir"
                                ? "bg-green-600 text-white shadow-sm"
                                : "border border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                            }`}
                          >
                            <Check size={16} />
                            Hadir
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(
                                student.id,
                                "tidak_hadir"
                              )
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                              student.status ===
                              "tidak_hadir"
                                ? "bg-red-600 text-white shadow-sm"
                                : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                            }`}
                          >
                            <X size={16} />
                            Tidak Hadir
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-12 text-center"
                    >
                      <div className="mx-auto flex max-w-sm flex-col items-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                          <Search size={22} />
                        </div>

                        <p className="font-medium text-slate-900">
                          Siswa tidak ditemukan
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          Coba gunakan nama atau NIS yang
                          berbeda.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Menampilkan{" "}
              <span className="font-semibold text-slate-700">
                {filteredStudents.length}
              </span>{" "}
              dari{" "}
              <span className="font-semibold text-slate-700">
                {total}
              </span>{" "}
              siswa
            </p>

            <div className="flex gap-2">
              <button
                onClick={resetAttendance}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                <RotateCcw size={17} />
                Reset
              </button>

              <button
                onClick={saveAttendance}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
              >
                <Check size={17} />
                Simpan Absensi
              </button>
            </div>
          </div>
        </section>

        {/* Success Notification */}
        {saved && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500">
              <Check size={16} />
            </div>

            Absensi berhasil disimpan
          </div>
        )}
      </div>
    </main>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "blue" | "green" | "red" | "orange";
}) {
  const styles = {
    blue: {
      icon: "bg-blue-100 text-blue-600",
      number: "text-blue-600",
    },
    green: {
      icon: "bg-green-100 text-green-600",
      number: "text-green-600",
    },
    red: {
      icon: "bg-red-100 text-red-600",
      number: "text-red-600",
    },
    orange: {
      icon: "bg-orange-100 text-orange-600",
      number: "text-orange-600",
    },
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p
            className={`mt-2 text-3xl font-bold ${styles[color].number}`}
          >
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles[color].icon}`}
        >   
          {icon}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: AttendanceStatus;
}) {
  const styles = {
    belum_absen:
      "bg-slate-100 text-slate-600 border-slate-200",
    hadir:
      "bg-green-50 text-green-700 border-green-200",
    tidak_hadir:
      "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {statusLabel[status]}
    </span>
  );
}