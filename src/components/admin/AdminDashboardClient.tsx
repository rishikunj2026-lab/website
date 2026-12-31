"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Users,
  MessageSquare,
  Droplets,
  CalendarDays,
  Image as ImageIcon,
  Plus,
  Trash2,
  Pencil,
  Search,
  ExternalLink,
  Upload,
  X,
} from "lucide-react";
import { RishikunjLogo } from "@/components/ui/RishikunjLogo";
import { RishikunjLoader } from "@/components/ui/RishikunjLoader";
import { ACTIVITY_CATEGORIES, type ActivityCategory } from "@/lib/validation";
import { formatDisplayDate } from "@/lib/date";
import type {
  ActivityItem,
  BloodDonorRecord,
  ContactRecord,
  GalleryItem,
  VolunteerRecord,
} from "@/types";

type TabKey =
  | "overview"
  | "volunteers"
  | "messages"
  | "donors"
  | "activities"
  | "gallery";

interface DashboardResponse {
  counts: {
    volunteers: number;
    messages: number;
    donors: number;
    activities: number;
    gallery: number;
  };
  volunteers: VolunteerRecord[];
  messages: ContactRecord[];
  donors: BloodDonorRecord[];
  activities: ActivityItem[];
  gallery: GalleryItem[];
}

const emptyActivityForm = {
  titleEn: "",
  titleHi: "",
  category: "blood-donation" as ActivityCategory,
  date: new Date().toISOString().split("T")[0],
  locationEn: "Sandla, Tehsil Badnawar, Dist. Dhar",
  locationHi: "संदला, तहसील बदनावर, जिला धार",
  summaryEn: "",
  summaryHi: "",
  descriptionEn: "",
  descriptionHi: "",
  imageUrl: "",
  images: [] as string[],
  isDemo: false,
};

const emptyGalleryForm = {
  titleEn: "",
  titleHi: "",
  captionEn: "",
  captionHi: "",
  category: "blood-donation" as ActivityCategory,
  date: new Date().toISOString().split("T")[0],
  imageUrl: "",
  isDemo: false,
};

/**
 * Resizes and compresses an uploaded image file in the browser so it stores
 * cleanly in MongoDB without exceeding document size limits.
 */
function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminDashboardClient({
  adminName,
  adminEmail,
}: {
  adminName: string;
  adminEmail: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("activities");
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [bloodFilter, setBloodFilter] = useState("all");

  const [activityForm, setActivityForm] = useState(emptyActivityForm);
  const [showHindiFields, setShowHindiFields] = useState(false);
  const [editingActivityId, setEditingActivityId] = useState<string | null>(
    null
  );
  const [galleryForm, setGalleryForm] = useState(emptyGalleryForm);
  const [actionMsg, setActionMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const loadDashboard = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/dashboard");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to load dashboard.");
      } else {
        setError("");
        setData(json);
      }
    } catch {
      setError("Network error while loading dashboard.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    Promise.resolve().then(() => {
      void loadDashboard();
    });
  }, [loadDashboard]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleActivityImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    try {
      const compressed = await Promise.all(files.map(compressImageFile));
      setActivityForm((prev) => {
        const nextImages = [...prev.images, ...compressed].slice(0, 10);
        return {
          ...prev,
          images: nextImages,
          imageUrl: prev.imageUrl || nextImages[0] || "",
        };
      });
    } catch {
      setActionMsg("Could not process one of the selected images.");
    }
    e.target.value = "";
  };

  const removeActivityImage = (index: number) => {
    setActivityForm((prev) => {
      const nextImages = prev.images.filter((_, i) => i !== index);
      return {
        ...prev,
        images: nextImages,
        imageUrl: nextImages[0] || "",
      };
    });
  };

  const handleGalleryImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setGalleryForm((prev) => ({ ...prev, imageUrl: compressed }));
    } catch {
      setActionMsg("Could not process the selected image.");
    }
    e.target.value = "";
  };

  const handleSaveActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setActionMsg("");
    const url = editingActivityId
      ? `/api/admin/activities/${editingActivityId}`
      : "/api/admin/activities";
    const method = editingActivityId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activityForm),
      });
      const json = await res.json();
      if (!res.ok) {
        setActionMsg(json.error || "Failed to save activity.");
        return;
      }
      setActivityForm(emptyActivityForm);
      setEditingActivityId(null);
      setActionMsg("Activity saved and published!");
      await loadDashboard();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteActivity = async (id: string) => {
    const res = await fetch(`/api/admin/activities/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setActionMsg("Activity deleted.");
      await loadDashboard();
    }
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setActionMsg("");
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...galleryForm,
          titleHi: galleryForm.titleHi || galleryForm.titleEn,
          captionHi: galleryForm.captionHi || galleryForm.captionEn,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setActionMsg(json.error || "Failed to add gallery image.");
        return;
      }
      setGalleryForm(emptyGalleryForm);
      setActionMsg("Gallery photo added!");
      await loadDashboard();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setActionMsg("Gallery photo deleted.");
      await loadDashboard();
    }
  };

  const q = search.trim().toLowerCase();

  const filteredVolunteers = (data?.volunteers || []).filter(
    (v) =>
      !q ||
      v.fullName.toLowerCase().includes(q) ||
      v.location.toLowerCase().includes(q) ||
      v.mobile.includes(q)
  );

  const filteredMessages = (data?.messages || []).filter(
    (m) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q) ||
      m.mobile.includes(q)
  );

  const filteredDonors = (data?.donors || []).filter(
    (d) =>
      (bloodFilter === "all" || d.bloodGroup === bloodFilter) &&
      (!q ||
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.mobile.includes(q))
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-[#0f294a] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <RishikunjLogo className="w-9 h-9" />
            <div>
              <div className="font-bold text-sm sm:text-base">
                Rishikunj Admin
              </div>
              <div className="text-[11px] text-slate-300">
                {adminName} ({adminEmail})
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-xs font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["overview", "Overview"],
              ["activities", "Activities"],
              ["gallery", "Gallery"],
              ["volunteers", "Volunteers"],
              ["messages", "Contact Messages"],
              ["donors", "Blood Donors"],
            ] as [TabKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                tab === key
                  ? "bg-[#0f294a] text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        {actionMsg && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-800">
            {actionMsg}
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 flex items-center justify-center">
            <RishikunjLoader size="md" />
          </div>
        ) : (
          <>
            {tab === "overview" && data && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  {
                    label: "Volunteers",
                    count: data.counts.volunteers,
                    icon: Users,
                  },
                  {
                    label: "Messages",
                    count: data.counts.messages,
                    icon: MessageSquare,
                  },
                  {
                    label: "Blood Donors",
                    count: data.counts.donors,
                    icon: Droplets,
                  },
                  {
                    label: "Activities",
                    count: data.counts.activities,
                    icon: CalendarDays,
                  },
                  {
                    label: "Gallery Photos",
                    count: data.counts.gallery,
                    icon: ImageIcon,
                  },
                ].map(({ label, count, icon: Icon }) => (
                  <div
                    key={label}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs"
                  >
                    <Icon className="w-5 h-5 text-amber-600 mb-3" />
                    <div className="text-2xl font-extrabold text-[#0f294a]">
                      {count}
                    </div>
                    <div className="text-xs font-medium text-slate-500 mt-0.5">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {(tab === "volunteers" || tab === "messages" || tab === "donors") && (
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search by name, mobile, or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
                {tab === "donors" && (
                  <select
                    value={bloodFilter}
                    onChange={(e) => setBloodFilter(e.target.value)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
                  >
                    <option value="all">All Blood Groups</option>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                      (bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      )
                    )}
                  </select>
                )}
              </div>
            )}

            {tab === "volunteers" && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="p-4">Name</th>
                      <th className="p-4">Mobile</th>
                      <th className="p-4">Location</th>
                      <th className="p-4">Interest</th>
                      <th className="p-4">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredVolunteers.map((v) => (
                      <tr key={v._id}>
                        <td className="p-4 font-semibold text-[#0f294a]">
                          {v.fullName}
                        </td>
                        <td className="p-4">{v.mobile}</td>
                        <td className="p-4">{v.location}</td>
                        <td className="p-4">{v.interestArea}</td>
                        <td className="p-4 text-slate-600 max-w-xs truncate">
                          {v.message || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "messages" && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="p-4">Name</th>
                      <th className="p-4">Mobile</th>
                      <th className="p-4">Subject</th>
                      <th className="p-4">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredMessages.map((m) => (
                      <tr key={m._id}>
                        <td className="p-4 font-semibold text-[#0f294a]">
                          {m.name}
                        </td>
                        <td className="p-4">{m.mobile}</td>
                        <td className="p-4">{m.subject}</td>
                        <td className="p-4 text-slate-600 max-w-md">
                          {m.message}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "donors" && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="p-4">Name</th>
                      <th className="p-4">Blood Group</th>
                      <th className="p-4">Mobile (Confidential)</th>
                      <th className="p-4">Location</th>
                      <th className="p-4">Consent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredDonors.map((d) => (
                      <tr key={d._id}>
                        <td className="p-4 font-semibold text-[#0f294a]">
                          {d.name}
                        </td>
                        <td className="p-4 font-bold text-red-700">
                          {d.bloodGroup}
                        </td>
                        <td className="p-4">{d.mobile}</td>
                        <td className="p-4">{d.location}</td>
                        <td className="p-4">{d.consent ? "Yes" : "No"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "activities" && data && (
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <form
                  onSubmit={handleSaveActivity}
                  className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
                >
                  <h2 className="font-bold text-lg text-[#0f294a] flex items-center gap-2">
                    <Plus className="w-5 h-5 text-amber-600" />
                    <span>
                      {editingActivityId ? "Edit Activity" : "Add New Activity"}
                    </span>
                  </h2>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Voluntary Blood Donation Camp"
                      value={activityForm.titleEn}
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          titleEn: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Subtitle *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Short one-line summary for cards"
                      value={activityForm.summaryEn}
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          summaryEn: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Category *
                      </label>
                      <select
                        value={activityForm.category}
                        onChange={(e) =>
                          setActivityForm({
                            ...activityForm,
                            category: e.target.value as ActivityCategory,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        {ACTIVITY_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={activityForm.date}
                        onChange={(e) =>
                          setActivityForm({
                            ...activityForm,
                            date: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={activityForm.locationEn}
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          locationEn: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Notes *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Write full activity notes, details, and highlights..."
                      value={activityForm.descriptionEn}
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          descriptionEn: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Images (Upload from device or paste URL)
                    </label>
                    <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-300">
                      <Upload className="w-4 h-4" />
                      <span>Upload Images</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleActivityImageUpload}
                        className="hidden"
                      />
                    </label>

                    <input
                      type="text"
                      placeholder="Or paste Image URL (https://...)"
                      value={
                        activityForm.imageUrl.startsWith("data:")
                          ? ""
                          : activityForm.imageUrl
                      }
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          imageUrl: e.target.value,
                        })
                      }
                      className="mt-2 w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                    />

                    {activityForm.images.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {activityForm.images.map((src, idx) => (
                          <div key={idx} className="relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={src}
                              alt={`Preview ${idx + 1}`}
                              className="w-16 h-16 rounded-lg object-cover border border-slate-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeActivityImage(idx)}
                              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center shadow"
                              aria-label="Remove image"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setShowHindiFields((v) => !v)}
                      className="text-xs font-semibold text-[#0f294a] hover:underline"
                    >
                      {showHindiFields
                        ? "Hide Hindi Translation (Optional)"
                        : "+ Add Hindi Translation (Optional)"}
                    </button>

                    {showHindiFields && (
                      <div className="mt-3 space-y-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <input
                          type="text"
                          placeholder="Title (Hindi)"
                          value={activityForm.titleHi}
                          onChange={(e) =>
                            setActivityForm({
                              ...activityForm,
                              titleHi: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Subtitle (Hindi)"
                          value={activityForm.summaryHi}
                          onChange={(e) =>
                            setActivityForm({
                              ...activityForm,
                              summaryHi: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Location (Hindi)"
                          value={activityForm.locationHi}
                          onChange={(e) =>
                            setActivityForm({
                              ...activityForm,
                              locationHi: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                        />
                        <textarea
                          rows={3}
                          placeholder="Notes (Hindi)"
                          value={activityForm.descriptionHi}
                          onChange={(e) =>
                            setActivityForm({
                              ...activityForm,
                              descriptionHi: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2.5 rounded-lg bg-[#0f294a] hover:bg-[#1a3b66] disabled:opacity-60 text-white text-sm font-semibold"
                    >
                      {saving
                        ? "Saving..."
                        : editingActivityId
                        ? "Update Activity"
                        : "Publish Activity"}
                    </button>
                    {editingActivityId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingActivityId(null);
                          setActivityForm(emptyActivityForm);
                        }}
                        className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {data.activities.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
                      No activities published yet. Use the form on the left to add your first activity!
                    </div>
                  ) : (
                    data.activities.map((a) => (
                      <div
                        key={a._id}
                        className="bg-white rounded-xl border border-slate-200 p-4 flex items-start justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          {a.imageUrl && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={a.imageUrl}
                              alt={a.titleEn}
                              className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs text-slate-500">
                              {a.category} • {formatDisplayDate(a.date)}
                            </div>
                            <div className="font-bold text-[#0f294a]">
                              {a.titleEn}
                            </div>
                            <div className="text-xs text-slate-600 mt-1 line-clamp-2">
                              {a.summaryEn}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingActivityId(a._id);
                              setActivityForm({
                                titleEn: a.titleEn,
                                titleHi: a.titleHi,
                                category: a.category,
                                date: a.date,
                                locationEn: a.locationEn,
                                locationHi: a.locationHi,
                                summaryEn: a.summaryEn,
                                summaryHi: a.summaryHi,
                                descriptionEn: a.descriptionEn,
                                descriptionHi: a.descriptionHi,
                                imageUrl: a.imageUrl || "",
                                images:
                                  a.images && a.images.length > 0
                                    ? a.images
                                    : a.imageUrl
                                    ? [a.imageUrl]
                                    : [],
                                isDemo: Boolean(a.isDemo),
                              });
                            }}
                            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50"
                            aria-label="Edit"
                          >
                            <Pencil className="w-4 h-4 text-slate-600" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteActivity(a._id)}
                            className="p-2 rounded-lg border border-red-200 hover:bg-red-50"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {tab === "gallery" && data && (
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <form
                  onSubmit={handleSaveGallery}
                  className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 space-y-3"
                >
                  <h2 className="font-bold text-[#0f294a]">Add Gallery Photo</h2>
                  <input
                    type="text"
                    required
                    placeholder="Title"
                    value={galleryForm.titleEn}
                    onChange={(e) =>
                      setGalleryForm({ ...galleryForm, titleEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <select
                    value={galleryForm.category}
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        category: e.target.value as ActivityCategory,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                  >
                    {ACTIVITY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    required
                    value={galleryForm.date}
                    onChange={(e) =>
                      setGalleryForm({ ...galleryForm, date: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-300">
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleGalleryImageUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Or paste Image URL (https://...)"
                    value={galleryForm.imageUrl}
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        imageUrl: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Caption / Notes"
                    value={galleryForm.captionEn}
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        captionEn: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0f294a] text-white text-sm font-semibold disabled:opacity-60"
                  >
                    {saving ? "Uploading..." : "Add Photo"}
                  </button>
                </form>

                <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
                  {data.gallery.map((g) => (
                    <div
                      key={g._id}
                      className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={g.imageUrl}
                          alt={g.titleEn}
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-[#0f294a] truncate">
                            {g.titleEn}
                          </div>
                          <div className="text-xs text-slate-500">
                            {g.category} • {formatDisplayDate(g.date)}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteGallery(g._id)}
                        className="p-2 rounded-lg border border-red-200 hover:bg-red-50 shrink-0"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
