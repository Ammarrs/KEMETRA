
import React, { useEffect, useState } from "react";
import {
  LuBookOpen,
  LuMapPin,
  LuCircleCheck,
  LuFilePenLine,
  LuHeadphones,
  LuBox,
  LuCalendar,
  LuPlus,
  LuHourglass,
  LuArrowRight,
  LuInfo,
  LuArrowUpRight,
  LuChevronDown,
} from "react-icons/lu";

import { useAdminOverview } from "../../context/Admin/AdminOverviewContext";

const RANGES = [
  "1-30 Oct 2026 · This month",
  "1-30 Sep 2026 · Last month",
  "1 Jan - 30 Oct 2026 · This year",
];

const ACTIVITY = [
  {
    id: 1,
    title: "Giza: a horizon in stone",
    meta: "Draft updated · Nour Hassan",
    time: "Today, 10:42",
    status: "Draft",
  },
  {
    id: 2,
    title: "A sanctuary above the city",
    meta: "English version reviewed · Mariam Ali",
    time: "Today, 09:15",
    status: "Published",
  },
  {
    id: 3,
    title: "The art of the courtyard",
    meta: "Transcript revised · Omar Adel",
    time: "Yesterday",
    status: "Published",
  },
  {
    id: 4,
    title: "Along the Nile at Philae",
    meta: "Moved out of the public collection",
    time: "28 Oct 2026",
    status: "Archived",
  },
];

const DISCOVERED = [
  {
    title: "Giza, a landscape of memory",
    source: "Giza Pyramids · Sample data",
    reads: "1,284 reads",
    listens: "436 listens",
    img: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=200&q=80",
  },
  {
    title: "A sanctuary above the city",
    source: "The Hanging Church · Sample data",
    reads: "968 reads",
    listens: "312 listens",
    img: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=200&q=80",
  },
  {
    title: "The art of the courtyard",
    source: "Sultan Hassan · Sample data",
    reads: "742 reads",
    listens: "228 listens",
    img: "https://images.unsplash.com/photo-1597211684565-dca64d72bdfe?w=200&q=80",
  },
];

const STATUS_STYLES = {
  Draft: "border-primary/50 bg-primary/10 text-muted",
  Published: "border-success/40 bg-success/10 text-success",
  Archived: "border-border bg-surface-secondary text-muted-foreground",
};

const FILTERS = ["All", "Draft", "Published", "Archived"];

function Overview() {
  const { overview, loading, error, fetchOverview } = useAdminOverview();

  const [range, setRange] = useState(RANGES[0]);
  const [rangeOpen, setRangeOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  // Dashboard statistics
  const STATS = [
    {
      label: "Total stories",
      value: overview?.storiesNum ?? "—",
      note: "Across all heritage collections",
      icon: LuBookOpen,
    },
    {
      label: "Historic places",
      value: "—",
      note: "Not connected yet",
      icon: LuMapPin,
    },
    {
      label: "Published stories",
      value: overview?.publishedStoriesCount ?? "—",
      note: "Available in the collection",
      icon: LuCircleCheck,
    },
    {
      label: "Draft stories",
      value: overview?.draftStoriesCount ?? "—",
      note: "In the editorial workspace",
      icon: LuFilePenLine,
    },
    {
      label: "Audio recordings",
      value: "—",
      note: "Not connected yet",
      icon: LuHeadphones,
    },
    {
      label: "3D experiences",
      value: overview?.all3DExpCount ?? "—",
      note: "Published temples with ready models",
      icon: LuBox,
    },
  ];

  // Collection status
  const totalStories = overview?.storiesNum ?? 0;
  const publishedStories = overview?.publishedStoriesCount ?? 0;
  const draftStories = overview?.draftStoriesCount ?? 0;

  const archivedStories = overview
    ? Math.max(totalStories - publishedStories - draftStories, 0)
    : 0;

  const STATUS_COUNTS = [
    {
      label: "Published",
      value: publishedStories,
      total: totalStories,
      bar: "bg-success",
    },
    {
      label: "Draft",
      value: draftStories,
      total: totalStories,
      bar: "bg-primary",
    },
    {
      label: "Archived",
      value: archivedStories,
      total: totalStories,
      bar: "bg-muted-foreground",
    },
  ];

  const filteredActivity = ACTIVITY.filter(
    (item) => filter === "All" || item.status === filter
  );

  const visibleActivity = showAll
    ? filteredActivity
    : filteredActivity.slice(0, 3);

  return (
    <div className="w-full px-4 py-6 sm:px-6 md:px-8 md:py-8 xl:px-10">
      {/* Header */}
      <div className="flex flex-col gap-2.5">
        <span className="text-[11px] font-semibold tracking-[0.18em] text-muted md:text-xs">
          THE COLLECTION AT A GLANCE
        </span>

        <h1 className="text-3xl font-semibold text-foreground md:text-4xl xl:text-5xl">
          Admin Overview
        </h1>

        <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
          A considered view of your living heritage collection.
        </p>
      </div>

      {/* Data notice */}
      <div className="mt-6 flex gap-3 rounded-lg border border-success/30 bg-success/10 p-4 md:mt-8">
        <LuInfo className="mt-0.5 shrink-0 text-lg text-success" />

        <div>
          <p className="text-sm font-semibold text-success">
            Live collection statistics
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Collection counts are retrieved from the database.
            Activity and discovery analytics are still sample data.
          </p>
        </div>
      </div>

      {/* Loading state */}
      {loading && !overview && (
        <p className="mt-4 text-sm text-muted-foreground">
          Loading dashboard data...
        </p>
      )}

      {/* Error state */}
      {error && (
        <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Range selector */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-foreground">
          Collection overview
        </span>

        <div className="relative">
          <button
            type="button"
            onClick={() => setRangeOpen((open) => !open)}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-secondary md:px-4 md:text-sm"
          >
            <LuCalendar className="text-base text-primary" />

            <span className="hidden sm:inline">{range}</span>
            <span className="sm:hidden">1-30 Oct 2026</span>

            <LuChevronDown
              className={`transition-transform ${
                rangeOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {rangeOpen && (
            <ul className="absolute right-0 z-10 mt-2 w-72 overflow-hidden rounded-lg border border-border bg-card shadow-lg">
              {RANGES.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => {
                      setRange(item);
                      setRangeOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-surface ${
                      range === item
                        ? "font-semibold text-muted"
                        : "text-foreground"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-5 grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-3">
        {STATS.map(({ label, value, note, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-4 md:p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-medium text-foreground md:text-sm">
                {label}
              </span>

              <Icon className="shrink-0 text-base text-primary md:text-lg" />
            </div>

            <span className="text-3xl font-light text-foreground md:text-4xl">
              {value}
            </span>

            <span className="text-[11px] leading-snug text-muted-foreground md:text-xs">
              {note}
            </span>
          </div>
        ))}
      </div>

      {/* Continue the collection */}
      <div className="mt-5 rounded-xl bg-secondary p-5 md:mt-6 md:p-6">
        <h2 className="text-xl text-background md:text-2xl">
          Continue the collection
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap md:gap-3">
          <button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-secondary hover:bg-primary-hover">
            <LuPlus /> Add Story
          </button>

          <button className="flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface">
            <LuMapPin /> Add Place
          </button>

          <button className="flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface">
            <LuHourglass /> Add Timeline Event
          </button>
        </div>
      </div>

      {/* Activity + status */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:mt-6 xl:grid-cols-3 xl:gap-6">
        {/* Recent content activity */}
        <section className="rounded-xl border border-border bg-surface p-5 md:p-6 xl:col-span-2">
          <h2 className="text-xl md:text-2xl">
            Recent content activity
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Sample records · Latest editorial changes
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setFilter(item);
                  setShowAll(false);
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  filter === item
                    ? "bg-secondary text-background"
                    : "bg-background text-muted-foreground hover:bg-surface-secondary"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <ul className="mt-4 divide-y divide-divider">
            {visibleActivity.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {item.title}
                  </p>

                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.meta}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.time}
                  </p>
                </div>

                <span
                  className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLES[item.status]}`}
                >
                  <span className="h-1 w-1 rounded-full bg-current" />
                  {item.status}
                </span>
              </li>
            ))}

            {visibleActivity.length === 0 && (
              <li className="py-6 text-center text-sm text-muted-foreground">
                No records match this filter.
              </li>
            )}
          </ul>

          {filteredActivity.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAll((show) => !show)}
              className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-secondary"
            >
              <LuArrowRight />
              {showAll ? "Show less" : "View all stories"}
            </button>
          )}
        </section>

        {/* Collection status */}
        <section className="flex flex-col rounded-xl border border-border bg-surface p-5 md:p-6">
          <h2 className="text-xl md:text-2xl">Collection status</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {overview
              ? `${totalStories} story records · Live data`
              : "Waiting for collection data"}
          </p>

          <div className="mt-5 flex flex-col gap-4">
            {STATUS_COUNTS.map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">{item.label}</span>

                  <span className="font-semibold text-foreground">
                    {overview ? item.value : "—"}
                  </span>
                </div>

                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-secondary">
                  <div
                    className={`h-full rounded-full ${item.bar}`}
                    style={{
                      width:
                        overview && item.total > 0
                          ? `${(item.value / item.total) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-divider pt-5">
            <p className="text-sm font-semibold text-foreground">
              Editorial attention
            </p>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              3 drafts need cover descriptions. 2 audio records await
              transcript review.
            </p>

            <button className="mt-4 w-full rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-secondary sm:w-auto">
              Review drafts
            </button>
          </div>
        </section>
      </div>

      {/* Stories being discovered */}
      <section className="mt-5 rounded-xl border border-border bg-surface p-5 md:mt-6 md:p-6">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-muted">
          SAMPLE ANALYTICS · NOT LIVE TRAFFIC
        </p>

        <h2 className="mt-2 text-xl md:text-2xl">
          Stories being discovered
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Illustrative reading and listening totals for 1-30 Oct 2026.
        </p>

        <ul className="mt-5 divide-y divide-divider">
          {DISCOVERED.map((item) => (
            <li
              key={item.title}
              className="flex items-center gap-4 py-4"
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-14 w-14 shrink-0 rounded-lg object-cover md:h-16 md:w-16"
              />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground md:text-base">
                  {item.title}
                </p>

                <p className="truncate text-xs text-muted-foreground">
                  {item.source}
                </p>

                <p className="mt-1 text-xs font-medium text-success">
                  {item.reads} · {item.listens}
                </p>
              </div>

              <LuArrowUpRight className="shrink-0 text-lg text-primary" />
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-8 border-t border-divider pt-4 text-xs text-muted-foreground">
        KEMETRA · Curatorial workspace · Dashboard statistics connected to
        the database.
      </footer>
    </div>
  );
}

export default Overview;
