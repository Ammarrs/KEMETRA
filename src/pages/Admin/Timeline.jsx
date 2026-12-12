import { useEffect, useMemo, useState } from "react";

import AdminTimelineHeader from "../../components/admin/timeline/AdminTimelineHeader";
import TimelineNotice from "../../components/admin/timeline/TimelineNotice";
import TimelineFilters from "../../components/admin/timeline/TimelineFilters";
import MilestoneList from "../../components/admin/timeline/MilestoneList";
import MilestoneEditor from "../../components/admin/timeline/MilestoneEditor";

import {
  getAdminTimeline,
  addMilestone,
  updateMilestone,
  deleteMilestone,
  reorderMilestones,
  getApiError,
} from "../../services/heritageApi";

const fallbackImage = "/story/592b737b45f754171d2663cd232cf9bd1602e461.jpg";

const fromApi = (item) => ({
  ...item,
  id: item._id,
  era: item.name,
  title: item.subtitle,
  dateLabel: item.period,
  summary: item.focus || "",
  place: item.relatedPlace || "Giza Pyramids",
  story: item.relatedStory || "Story pending",
  orderLabel: "First milestone",
  imageDescription: item.imageDescription || "",
  sourceNote: item.sourceNote || "",
});

const toApi = (item) => ({
  name: item.era,
  slug:
    item.slug ||
    item.era
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),

  subtitle: item.title,
  period: item.dateLabel,
  category: item.category || "Pharaonic",
  description: item.description,
  focus: item.summary,
  landscape: item.landscape || "",
  closer: item.closer || "",
  image: item.image || "",
  imageDescription: item.imageDescription,
  relatedPlace: item.place,
  relatedStory: item.story,
  certainty: item.certainty,
  sourceNote: item.sourceNote,
  status: item.status,
  order: item.order ?? 0,
});

const emptyMilestone = {
  id: null,
  era: "Old Kingdom",
  title: "",
  dateLabel: "",
  category: "Pharaonic",
  description: "",
  summary: "",
  landscape: "",
  closer: "",
  image: "",
  imageDescription: "",
  place: "Giza Pyramids",
  story: "Story pending",
  certainty: "Approximate",
  status: "Draft",
  orderLabel: "First milestone",
  sourceNote: "",
  isNew: true,
};

const Timeline = () => {
  const [milestones, setMilestones] = useState([]);
  const [draft, setDraft] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    era: "all",
    status: "all",
    order: "earliest",
  });

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const reload = async () => {
    const records = await getAdminTimeline();

    setMilestones(records.map(fromApi));

    return records;
  };

  useEffect(() => {
    let active = true;

    getAdminTimeline()
      .then((records) => {
        if (active) {
          setMilestones(records.map(fromApi));
        }
      })
      .catch((err) => {
        if (active) {
          setError(getApiError(err));
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const result = milestones.filter(
      (item) =>
        (!query ||
          `${item.title} ${item.era} ${item.place} ${item.story}`
            .toLowerCase()
            .includes(query)) &&
        (filters.era === "all" || item.era === filters.era) &&
        (filters.status === "all" || item.status === filters.status),
    );

    return filters.order === "latest" ? [...result].reverse() : result;
  }, [milestones, filters]);

  const selectedId = draft?.id ?? null;

  const selectMilestone = (id) => {
    const milestone = milestones.find((item) => item.id === id);

    if (milestone) {
      setDraft({
        ...milestone,
        isNew: false,
      });
    }
  };

  const run = async (operation, message) => {
    setBusy(true);
    setError("");
    setNotice("");

    try {
      await operation();
      await reload();

      setNotice(message);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const save = () => {
    if (
      !draft ||
      !draft.era.trim() ||
      !draft.title.trim() ||
      !draft.dateLabel.trim() ||
      !draft.description.trim()
    ) {
      setError("Era, title, date and description are required.");

      return;
    }

    run(async () => {
      if (draft.isNew) {
        await addMilestone(
          toApi({
            ...draft,
            order: milestones.length,
          }),
        );
      } else {
        await updateMilestone(draft.id, toApi(draft));
      }

      setDraft(null);
    }, "Milestone saved to MongoDB.");
  };

  const remove = (id) => {
    if (!window.confirm("Permanently delete this milestone from MongoDB?")) {
      return;
    }

    run(async () => {
      await deleteMilestone(id);
      setDraft(null);
    }, "Milestone deleted.");
  };

  const move = (id, direction) => {
    const index = milestones.findIndex((item) => item.id === id);

    const target = index + direction;

    if (index < 0 || target < 0 || target >= milestones.length) {
      return;
    }

    const next = [...milestones];

    [next[index], next[target]] = [next[target], next[index]];

    run(
      () => reorderMilestones(next.map((item) => item.id)),
      "Timeline order saved.",
    );
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8">
        <p className="mb-6 font-body text-xs text-muted-foreground">
          Admin / Timeline
        </p>

        <AdminTimelineHeader
          onAddMilestone={() => setDraft({ ...emptyMilestone })}
          onPreview={() =>
            window.open("/timeline", "_blank", "noopener,noreferrer")
          }
        />

        <TimelineNotice />

        <TimelineFilters
          filters={filters}
          onChange={(name, value) =>
            setFilters((current) => ({
              ...current,
              [name]: value,
            }))
          }
        />

        {loading && (
          <p role="status" className="mt-5 font-body">
            Loading milestones...
          </p>
        )}

        {busy && (
          <p role="status" className="mt-5 font-body">
            Saving changes...
          </p>
        )}

        {error && (
          <p role="alert" className="mt-5 font-body text-destructive">
            {error}
          </p>
        )}

        {notice && (
          <p role="status" className="mt-5 font-body text-success">
            {notice}
          </p>
        )}

        <div className="mt-8 grid items-start gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(430px,1.1fr)]">
          <MilestoneList
            milestones={filtered}
            selectedId={selectedId}
            onSelect={selectMilestone}
            onMove={move}
            onDelete={remove}
          />

          <MilestoneEditor
            milestone={draft}
            onChange={(name, value) =>
              setDraft((current) => ({
                ...current,
                [name]: value,
              }))
            }
            onSave={save}
            onCancel={() => setDraft(null)}
            onDelete={remove}
            image={draft?.image || fallbackImage}
          />
        </div>
      </div>
    </main>
  );
};

export default Timeline;
