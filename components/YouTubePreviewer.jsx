"use client";

/**
 * YouTube Thumbnail & Title Previewer
 * A free tool for creators to preview their thumbnails and titles
 * across different YouTube layouts before publishing.
 */

import { useState, useRef, useCallback } from "react";
import {
  Sun,
  Moon,
  Upload,
  ImagePlus,
  Monitor,
  Smartphone,
  LayoutList,
  Eye,
  Clock,
  User,
  Youtube,
} from "lucide-react";

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Generate a simple colored avatar from the first letter of the channel name */
const ChannelAvatar = ({ name, size = "md" }) => {
  const colors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-yellow-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
  ];
  const colorIndex = name
    ? name.charCodeAt(0) % colors.length
    : 0;
  const letter = name ? name[0].toUpperCase() : "C";
  const sizeClasses =
    size === "sm"
      ? "w-6 h-6 text-xs"
      : size === "lg"
      ? "w-10 h-10 text-base"
      : "w-9 h-9 text-sm";

  return (
    <div
      className={`${sizeClasses} ${colors[colorIndex]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}
    >
      {letter}
    </div>
  );
};

/** Placeholder thumbnail shown when no image is uploaded */
const ThumbnailPlaceholder = ({ className = "" }) => (
  <div
    className={`bg-gradient-to-br from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 flex items-center justify-center ${className}`}
  >
    <ImagePlus className="text-slate-400 dark:text-slate-500" size={32} />
  </div>
);

// ─── Preview Card: Desktop Home ─────────────────────────────────────────────

/**
 * Mimics the YouTube desktop homepage grid card.
 * Large 16:9 thumbnail, then avatar + title + meta below.
 */
const DesktopHomeCard = ({ thumbnail, title, channel, views, timeAgo, isDark }) => {
  const bg = isDark ? "bg-[#0f0f0f] text-white" : "bg-white text-[#0f0f0f]";
  const metaColor = isDark ? "text-[#aaa]" : "text-[#606060]";

  return (
    <article
      className={`${bg} rounded-xl overflow-hidden w-full max-w-[340px] cursor-pointer group`}
      aria-label="Desktop home feed preview"
    >
      {/* 16:9 Thumbnail */}
      <div className="relative w-full aspect-video overflow-hidden rounded-xl">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt="Video thumbnail preview"
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <ThumbnailPlaceholder className="w-full h-full" />
        )}
        {/* Duration badge mock */}
        <span className="absolute bottom-1.5 right-1.5 bg-black/90 text-white text-[11px] font-semibold px-1.5 py-0.5 rounded">
          12:34
        </span>
      </div>

      {/* Card body */}
      <div className="flex gap-3 pt-3 px-0.5 pb-1">
        <ChannelAvatar name={channel} size="md" />
        <div className="flex-1 min-w-0">
          {/* Title — YouTube clamps to 2 lines */}
          <p
            className="text-sm font-semibold leading-snug"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
            title={title}
          >
            {title || "Your video title will appear here"}
          </p>
          <p className={`text-xs mt-1 ${metaColor} truncate`}>
            {channel || "Channel Name"}
          </p>
          <p className={`text-xs ${metaColor}`}>
            {views || "0"} views · {timeAgo || "Just now"}
          </p>
        </div>
      </div>
    </article>
  );
};

// ─── Preview Card: Sidebar Suggested ────────────────────────────────────────

/**
 * Mimics the compact suggested video card in the YouTube right sidebar.
 * Small thumbnail left, title + meta stacked right.
 */
const SidebarCard = ({ thumbnail, title, channel, views, timeAgo, isDark }) => {
  const bg = isDark ? "bg-[#0f0f0f] text-white" : "bg-white text-[#0f0f0f]";
  const metaColor = isDark ? "text-[#aaa]" : "text-[#606060]";

  return (
    <article
      className={`${bg} flex gap-2 cursor-pointer group w-full max-w-[400px]`}
      aria-label="Desktop sidebar suggested video preview"
    >
      {/* Small 16:9 thumbnail */}
      <div className="relative flex-shrink-0 w-[168px] aspect-video rounded-lg overflow-hidden">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt="Video thumbnail preview"
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <ThumbnailPlaceholder className="w-full h-full" />
        )}
        <span className="absolute bottom-1 right-1 bg-black/90 text-white text-[10px] font-semibold px-1 py-0.5 rounded">
          12:34
        </span>
      </div>

      {/* Meta */}
      <div className="flex-1 min-w-0 py-0.5">
        {/* Title clamps to 2 lines on sidebar */}
        <p
          className="text-xs font-semibold leading-snug"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
          title={title}
        >
          {title || "Your video title will appear here"}
        </p>
        <p className={`text-[11px] mt-1 ${metaColor} truncate`}>
          {channel || "Channel Name"}
        </p>
        <p className={`text-[11px] ${metaColor}`}>
          {views || "0"} views · {timeAgo || "Just now"}
        </p>
      </div>
    </article>
  );
};

// ─── Preview Card: Mobile ────────────────────────────────────────────────────

/**
 * Mimics the YouTube mobile app feed card.
 * Full-width thumbnail, then title beneath (1 line truncated).
 */
const MobileCard = ({ thumbnail, title, channel, views, timeAgo, isDark }) => {
  const bg = isDark ? "bg-[#0f0f0f] text-white" : "bg-white text-[#0f0f0f]";
  const metaColor = isDark ? "text-[#aaa]" : "text-[#606060]";

  return (
    <article
      className={`${bg} w-full max-w-[360px] cursor-pointer group`}
      aria-label="Mobile feed preview"
    >
      {/* Full-width 16:9 thumbnail — no border-radius on mobile feed */}
      <div className="relative w-full aspect-video overflow-hidden">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt="Video thumbnail preview"
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <ThumbnailPlaceholder className="w-full h-full" />
        )}
        <span className="absolute bottom-1.5 right-1.5 bg-black/90 text-white text-[11px] font-semibold px-1.5 py-0.5 rounded">
          12:34
        </span>
      </div>

      {/* Card body */}
      <div className="flex gap-3 px-3 pt-3 pb-4">
        <ChannelAvatar name={channel} size="md" />
        <div className="flex-1 min-w-0">
          {/* Mobile clamps title to 2 lines as well */}
          <p
            className="text-sm font-semibold leading-snug"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
            title={title}
          >
            {title || "Your video title will appear here"}
          </p>
          <p className={`text-xs mt-1 ${metaColor}`}>
            {channel || "Channel Name"} · {views || "0"} views ·{" "}
            {timeAgo || "Just now"}
          </p>
        </div>
      </div>
    </article>
  );
};

// ─── Preview Section Label ───────────────────────────────────────────────────

const SectionLabel = ({ icon: Icon, label, isDark }) => (
  <div className="flex items-center gap-2 mb-3">
    <Icon
      size={15}
      className={isDark ? "text-slate-400" : "text-slate-500"}
    />
    <span
      className={`text-xs font-semibold uppercase tracking-widest ${
        isDark ? "text-slate-400" : "text-slate-500"
      }`}
    >
      {label}
    </span>
  </div>
);

// ─── Main Component ──────────────────────────────────────────────────────────

export default function YouTubePreviewer() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [isDark, setIsDark] = useState(false);
  const [thumbnail, setThumbnail] = useState(null);
  const [title, setTitle] = useState("");
  const [channel, setChannel] = useState("");
  const [views, setViews] = useState("1.2M");
  const [timeAgo, setTimeAgo] = useState("2 days ago");
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);

  // ── Image handling ─────────────────────────────────────────────────────────

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => setThumbnail(e.target.result);
    reader.readAsDataURL(file);
  }, []);

  const onFileChange = (e) => handleFile(e.target.files[0]);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      handleFile(e.dataTransfer.files[0]);
    },
    [handleFile]
  );

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = () => setIsDragging(false);

  // ── Shared preview props ───────────────────────────────────────────────────
  const previewProps = { thumbnail, title, channel, views, timeAgo, isDark };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      {/* ── Header / SEO section ─────────────────────────────────────────────── */}
      <header className="bg-white border-b border-slate-200 px-6 py-5 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Youtube className="text-red-600" size={28} />
            <h1 className="text-xl font-extrabold text-slate-800 leading-tight">
              Free YouTube Thumbnail Preview Tool
            </h1>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-1.5">
          <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
            Upload your thumbnail and type your title to see real-time previews
            across desktop, sidebar, and mobile layouts. Check YouTube title
            length on mobile and test your thumbnail in{" "}
            <strong>dark mode</strong> and <strong>light mode</strong> — all
            before you hit publish.
          </p>
        </div>
      </header>

      {/* ── App layout ──────────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        {/* ── LEFT: Control Panel ───────────────────────────────────────────── */}
        <section
          aria-label="Control panel"
          className="w-full lg:w-80 xl:w-96 flex-shrink-0 flex flex-col gap-4"
        >
          {/* Dark / Light mode toggle */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Preview Mode
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDark(false)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold border transition-all duration-150 ${
                  !isDark
                    ? "bg-amber-50 border-amber-400 text-amber-700 shadow-inner"
                    : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                }`}
              >
                <Sun size={15} />
                Light
              </button>
              <button
                onClick={() => setIsDark(true)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold border transition-all duration-150 ${
                  isDark
                    ? "bg-slate-800 border-slate-600 text-slate-100 shadow-inner"
                    : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                }`}
              >
                <Moon size={15} />
                Dark
              </button>
            </div>
          </div>

          {/* Thumbnail Upload */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Thumbnail Image
            </p>

            {/* Drag & Drop Zone */}
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-150 p-5 text-center
                ${
                  isDragging
                    ? "border-red-400 bg-red-50 scale-[1.01]"
                    : thumbnail
                    ? "border-green-400 bg-green-50"
                    : "border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100"
                }`}
            >
              {thumbnail ? (
                <>
                  <img
                    src={thumbnail}
                    alt="Uploaded thumbnail"
                    className="w-full aspect-video object-cover rounded-lg"
                  />
                  <p className="text-xs text-green-700 font-medium">
                    Click or drag to replace
                  </p>
                </>
              ) : (
                <>
                  <Upload
                    size={28}
                    className={isDragging ? "text-red-500" : "text-slate-400"}
                  />
                  <p className="text-sm font-medium text-slate-600">
                    {isDragging ? "Drop your image!" : "Drag & drop or click to upload"}
                  </p>
                  <p className="text-xs text-slate-400">PNG, JPG, WEBP — 1280×720 recommended</p>
                </>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onFileChange}
            />
          </div>

          {/* Text Inputs */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col gap-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Video Details
            </p>

            {/* Title */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-600">
                Video Title
              </span>
              <textarea
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Write your video title here..."
                maxLength={100}
                rows={3}
                className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition bg-slate-50 text-slate-800 placeholder:text-slate-400"
              />
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs font-medium ${
                    title.length > 70
                      ? title.length > 85
                        ? "text-red-500"
                        : "text-amber-500"
                      : "text-slate-400"
                  }`}
                >
                  {title.length}/100 characters
                </span>
                {title.length > 70 && (
                  <span className="text-xs text-amber-600 font-medium">
                    {title.length > 85 ? "⚠ May be cut off" : "Getting long"}
                  </span>
                )}
              </div>
            </label>

            {/* Channel Name */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                <User size={12} />
                Channel Name
              </span>
              <input
                type="text"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                placeholder="Your Channel"
                className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition bg-slate-50 text-slate-800 placeholder:text-slate-400"
              />
            </label>

            {/* Views + Time */}
            <div className="flex gap-3">
              <label className="flex flex-col gap-1.5 flex-1">
                <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                  <Eye size={12} />
                  Views
                </span>
                <input
                  type="text"
                  value={views}
                  onChange={(e) => setViews(e.target.value)}
                  placeholder="1.2M"
                  className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition bg-slate-50 text-slate-800 placeholder:text-slate-400"
                />
              </label>
              <label className="flex flex-col gap-1.5 flex-1">
                <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                  <Clock size={12} />
                  Time Ago
                </span>
                <input
                  type="text"
                  value={timeAgo}
                  onChange={(e) => setTimeAgo(e.target.value)}
                  placeholder="2 days ago"
                  className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition bg-slate-50 text-slate-800 placeholder:text-slate-400"
                />
              </label>
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={() => {
              setThumbnail(null);
              setTitle("");
              setChannel("");
              setViews("1.2M");
              setTimeAgo("2 days ago");
            }}
            className="text-sm text-slate-400 hover:text-red-500 transition py-1 font-medium"
          >
            Reset all fields
          </button>
        </section>

        {/* ── RIGHT: Live Preview Board ──────────────────────────────────────── */}
        <section
          aria-label="Live preview board"
          className={`flex-1 rounded-2xl p-5 sm:p-8 transition-colors duration-300 ${
            isDark ? "bg-[#0f0f0f]" : "bg-[#f9f9f9]"
          }`}
        >
          {/* Board header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2
                className={`text-base font-bold ${
                  isDark ? "text-white" : "text-slate-800"
                }`}
              >
                Live Preview Board
              </h2>
              <p
                className={`text-xs mt-0.5 ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Updates in real-time as you type
              </p>
            </div>
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                isDark
                  ? "bg-slate-800 text-slate-300"
                  : "bg-white text-slate-500 border border-slate-200"
              }`}
            >
              {isDark ? (
                <Moon size={11} />
              ) : (
                <Sun size={11} />
              )}
              {isDark ? "Dark Mode" : "Light Mode"}
            </div>
          </div>

          {/* Preview cards */}
          <div className="flex flex-col gap-10">

            {/* ── View 1: Desktop Homepage ── */}
            <div>
              <SectionLabel
                icon={Monitor}
                label="Desktop — Home Feed"
                isDark={isDark}
              />
              <div
                className={`rounded-xl p-4 sm:p-6 ${
                  isDark ? "bg-[#212121]" : "bg-white"
                } shadow-sm border ${
                  isDark ? "border-white/5" : "border-slate-200"
                }`}
              >
                {/* Simulate a 3-column grid, highlighting our card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <DesktopHomeCard {...previewProps} />
                  {/* Ghost cards for context */}
                  <div className="hidden sm:block opacity-20 pointer-events-none">
                    <DesktopHomeCard {...previewProps} title="Another video" channel="Other Channel" />
                  </div>
                  <div className="hidden sm:block opacity-10 pointer-events-none">
                    <DesktopHomeCard {...previewProps} title="Another video" channel="Other Channel" />
                  </div>
                </div>
              </div>
            </div>

            {/* ── View 2: Sidebar Suggested ── */}
            <div>
              <SectionLabel
                icon={LayoutList}
                label="Desktop — Sidebar Suggested"
                isDark={isDark}
              />
              <div
                className={`rounded-xl p-4 sm:p-6 ${
                  isDark ? "bg-[#212121]" : "bg-white"
                } shadow-sm border ${
                  isDark ? "border-white/5" : "border-slate-200"
                }`}
              >
                {/* Stack of suggested cards */}
                <div className="flex flex-col gap-2">
                  <SidebarCard {...previewProps} />
                  <div className="opacity-20 pointer-events-none">
                    <SidebarCard {...previewProps} title="Related video you might like" channel="Other Creator" />
                  </div>
                  <div className="opacity-10 pointer-events-none">
                    <SidebarCard {...previewProps} title="Another suggested video" channel="Third Channel" />
                  </div>
                </div>
              </div>
            </div>

            {/* ── View 3: Mobile ── */}
            <div>
              <SectionLabel
                icon={Smartphone}
                label="Mobile — Feed"
                isDark={isDark}
              />
              <div
                className={`rounded-xl p-4 sm:p-6 ${
                  isDark ? "bg-[#212121]" : "bg-white"
                } shadow-sm border ${
                  isDark ? "border-white/5" : "border-slate-200"
                }`}
              >
                {/* Simulate a phone shell around the cards */}
                <div className="mx-auto max-w-[360px]">
                  <div
                    className={`rounded-2xl overflow-hidden border-4 ${
                      isDark ? "border-slate-700" : "border-slate-300"
                    } shadow-xl`}
                  >
                    {/* Fake status bar */}
                    <div
                      className={`h-6 flex items-center px-4 ${
                        isDark ? "bg-[#0f0f0f]" : "bg-white"
                      }`}
                    >
                      <div className={`text-[10px] font-bold ${isDark ? "text-white" : "text-slate-800"}`}>9:41</div>
                    </div>
                    {/* Fake YouTube mobile top bar */}
                    <div
                      className={`flex items-center justify-between px-3 py-2 ${
                        isDark ? "bg-[#0f0f0f]" : "bg-white"
                      } border-b ${isDark ? "border-white/5" : "border-slate-100"}`}
                    >
                      <Youtube className="text-red-600" size={20} />
                      <div className={`w-6 h-6 rounded-full ${isDark ? "bg-slate-700" : "bg-slate-200"}`} />
                    </div>
                    {/* Feed */}
                    <div className={`${isDark ? "bg-[#0f0f0f]" : "bg-[#f9f9f9]"} flex flex-col gap-2 pb-2`}>
                      <MobileCard {...previewProps} />
                      <div className="opacity-20 pointer-events-none">
                        <MobileCard {...previewProps} title="Another video in your feed" channel="Other Creator" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="text-center py-6 text-xs text-slate-400 border-t border-slate-200">
        <p className="mb-2">YouTube Thumbnail &amp; Title Previewer — Not affiliated with YouTube or Google.</p>
        <a 
          href="https://github.com/ZubairAlltaf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-red-600 transition font-medium"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.002 12.002 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          Star on GitHub
        </a>
      </footer>
    </div>
  );
}
