import { useEffect, useMemo, useState } from "react";

import AdminStoriesHeader from "../../components/admin/stories/AdminStoriesHeader";
import StoriesFilters from "../../components/admin/stories/StoriesFilters";
import StoriesTable from "../../components/admin/stories/StoriesTable";
import StoriesPagination from "../../components/admin/stories/StoriesPagination";
import StoryEditorModal from "../../components/admin/stories/StoryEditorModal";

import { useAdminStories } from "../../context/Admin/AdminStoriesContext";

const pyramid = "/story/592b737b45f754171d2663cd232cf9bd1602e461.jpg";

const emptyStory = {
  id: null,
  title: "",
  language: "English",
  version: 1,
  era: "Pharaonic",
  place: "",
  status: "Draft",
  updated: new Date().toISOString().slice(0, 10),
  updatedLabel: new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }),
  image: pyramid,
  summary: "",
  isNew: true,
};

const Stories = () => {
  // Context
  const {
    stories,
    loading,
    error,
    fetchStories,
    addStory,
    updateStory,
    deleteStory,
  } = useAdminStories();

  // UI States
  const [filters, setFilters] = useState({
    search: "",
    era: "all",
    status: "all",
    order: "newest",
  });

  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState(null);
  const [actionError, setActionError] = useState("");

  // Fetch stories from backend
  useEffect(() => {
    fetchStories();
  }, [fetchStories]);

  // Filter and sort stories
  const filteredStories = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const result = stories.filter(
      (story) =>
        (!query ||
          `${story.title} ${story.place}`.toLowerCase().includes(query)) &&
        (filters.era === "all" || story.era === filters.era) &&
        (filters.status === "all" || story.status === filters.status),
    );

    return [...result].sort((a, b) => {
      if (filters.order === "title") {
        return a.title.localeCompare(b.title);
      }

      if (filters.order === "oldest") {
        return a.updated.localeCompare(b.updated);
      }

      return b.updated.localeCompare(a.updated);
    });
  }, [stories, filters]);

  // Pagination
  const itemsPerPage = 8;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStories.length / itemsPerPage),
  );

  const paginatedStories = filteredStories.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );

  // Stories statistics
  const totals = stories.reduce(
    (result, story) => {
      result[story.status] = (result[story.status] || 0) + 1;
      return result;
    },
    {
      Published: 0,
      Draft: 0,
      Archived: 0,
    },
  );

  const publishStory = async (id) => {
    const story = stories.find((item) => item.id === id);

    if (!story || story.status === "Published") return;

    try {
      setActionError("");

      await updateStory(id, {
        ...story,
        status: "Published",
      });
    } catch (err) {
      setActionError(err.response?.data?.message || "Failed to publish story");
    }
  };

  // Change filters
  const changeFilter = (name, value) => {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));

    setPage(1);
  };

  // Open create modal
  const openAddModal = () => {
    setActionError("");
    setDraft({ ...emptyStory });
  };

  // Open edit modal
  const editStory = (id) => {
    const story = stories.find((item) => item.id === id);

    if (!story) return;

    setActionError("");

    setDraft({
      ...story,
      isNew: false,
    });
  };

  // Update draft fields
  const handleDraftChange = (name, value) => {
    setDraft((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // Save story
  const saveStory = async () => {
    if (!draft?.title.trim() || !draft?.place.trim()) {
      return;
    }

    try {
      setActionError("");

      if (draft.isNew) {
        await addStory(draft);
      } else {
        await updateStory(draft.id, draft);
      }

      setDraft(null);
    } catch (err) {
      setActionError(
        err.response?.data?.message || err.message || "Failed to save story",
      );
    }
  };

  // Archive / Unarchive story
  const archiveStory = async (id) => {
    const story = stories.find((item) => item.id === id);

    if (!story) return;

    try {
      setActionError("");

      await updateStory(id, {
        ...story,
        status: story.status === "Archived" ? "Draft" : "Archived",
      });
    } catch (err) {
      setActionError(
        err.response?.data?.message || err.message || "Failed to update story",
      );
    }
  };

  // Delete story
  const handleDeleteStory = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this story?",
    );

    if (!confirmed) return;

    try {
      setActionError("");

      await deleteStory(id);
    } catch (err) {
      setActionError(
        err.response?.data?.message || err.message || "Failed to delete story",
      );
    }
  };

  // Close modal
  const closeModal = () => {
    setDraft(null);
    setActionError("");
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-360 px-4 py-7 sm:px-6 lg:px-8">
        <p className="mb-6 font-body text-xs text-muted-foreground">
          Admin / Stories
        </p>

        <AdminStoriesHeader
          totalStories={stories.length}
          onAddStory={openAddModal}
        />

        <StoriesFilters filters={filters} onChange={changeFilter} />

        <p className="mt-5 font-body text-xs leading-5 text-muted-foreground">
          Showing{" "}
          {filteredStories.length === 0 ? 0 : (page - 1) * itemsPerPage + 1}–
          {Math.min(page * itemsPerPage, filteredStories.length)} of{" "}
          {filteredStories.length} stories. Drafts are not visible on the public
          site.
        </p>

        {/* Loading */}
        {loading && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading stories...
          </p>
        )}

        {/* Fetch Error */}
        {error && <p className="py-4 text-sm text-red-500">{error}</p>}

        {/* Action Error */}
        {actionError && (
          <p className="py-4 text-sm text-red-500">{actionError}</p>
        )}

        {/* Stories Table */}
        {!loading && !error && (
          <>
            <StoriesTable
              stories={paginatedStories}
              onEdit={editStory}
              onArchive={archiveStory}
              onDelete={handleDeleteStory}
              onPublish={publishStory}
            />

            <StoriesPagination
              page={page}
              totalPages={totalPages}
              onChange={setPage}
              totals={totals}
            />
          </>
        )}

        <footer className="mt-10 border-t border-border py-5 font-body text-[0.65rem] text-muted-foreground">
          KEMETRA · Curatorial workspace
        </footer>
      </div>

      {/* Story Editor Modal */}
      <StoryEditorModal
        story={draft}
        onChange={handleDraftChange}
        onSave={saveStory}
        onClose={closeModal}
      />
    </main>
  );
};

export default Stories;
