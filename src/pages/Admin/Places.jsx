import { useEffect, useMemo, useState } from "react";

import AdminPageHeader from "../../components/admin/common/AdminPageHeader";
import AdminPageShell from "../../components/admin/common/AdminPageShell";
import AdminPagination from "../../components/admin/common/AdminPagination";

import PlaceEditorModal from "../../components/admin/places/PlaceEditorModal";
import PlacesFilters from "../../components/admin/places/PlacesFilters";
import PlacesList from "../../components/admin/places/PlacesList";

import { emptyPlace } from "../../data/adminPlaces";

import {
  getAdminPlaces,
  addPlace,
  updatePlace,
  archivePlace,
  getApiError,
} from "../../services/heritageApi";

const PER_PAGE = 6;

const sorters = {
  az: (a, b) => a.name.localeCompare(b.name),
  za: (a, b) => b.name.localeCompare(a.name),
  location: (a, b) =>
    a.location.localeCompare(b.location) || a.name.localeCompare(b.name),
};

const formatPlace = (place) => ({
  ...place,
  id: place._id,
  image: place.thumbnail?.image_url || "",
  guide: place.guide || "Not attached",
  status: place.status || (place.isPublished ? "Published" : "Draft"),
});

const preparePlace = (place) => ({
  name: place.name,
  slug:
    place.slug ||
    place.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  description: place.description || "",
  location: place.location,
  period: place.period || "",
  era: place.era,
  type: place.type,
  guide: place.guide,
  status: place.status,
});

const Places = () => {
  const [places, setPlaces] = useState([]);

  const [filters, setFilters] = useState({
    search: "",
    era: "all",
    type: "all",
    status: "all",
    order: "az",
  });

  const [requestedPage, setPage] = useState(1);
  const [draft, setDraft] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const editingId = draft === null ? null : draft.id;

  const loadPlaces = async () => {
    const data = await getAdminPlaces();

    setPlaces(data.map(formatPlace));
  };

  useEffect(() => {
    let active = true;

    getAdminPlaces()
      .then((data) => {
        if (active) {
          setPlaces(data.map(formatPlace));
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

    return places
      .filter(
        (place) =>
          (!query ||
            `${place.name} ${place.location}`.toLowerCase().includes(query)) &&
          (filters.era === "all" || place.era === filters.era) &&
          (filters.type === "all" || place.type === filters.type) &&
          (filters.status === "all" || place.status === filters.status),
      )
      .sort(sorters[filters.order]);
  }, [places, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  const page = Math.min(requestedPage, totalPages);

  const start = (page - 1) * PER_PAGE;

  const visible = filtered.slice(start, start + PER_PAGE);

  const changeFilter = (name, value) => {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));

    setPage(1);
  };

  const editPlace = (id) => {
    const place = places.find((item) => item.id === id);

    if (!place) return;

    setDraft({
      ...place,
      isNew: false,
    });
  };

  const closeEditor = () => {
    setDraft(null);
  };

  const savePlace = async () => {
    if (draft === null) return;

    if (
      !draft.name.trim() ||
      !draft.location.trim() ||
      !draft.description?.trim()
    ) {
      setError("Name, location and description are required.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const data = preparePlace(draft);

      if (draft.isNew) {
        await addPlace(data);
      } else {
        await updatePlace(draft.id, data);
      }

      await loadPlaces();

      closeEditor();

      setMessage("Place saved successfully.");
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const toggleArchive = async (id) => {
    const place = places.find((item) => item.id === id);

    if (!place) return;

    const status = place.status === "Archived" ? "Draft" : "Archived";

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await updatePlace(id, { status });

      await loadPlaces();

      if (editingId === id) {
        closeEditor();
      }

      setMessage(`Place changed to ${status}.`);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const deletePlace = async (id) => {
    const confirmed = window.confirm(
      "Archive this place? It will be hidden from the public website.",
    );

    if (!confirmed) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await archivePlace(id);

      await loadPlaces();

      if (editingId === id) {
        closeEditor();
      }

      setMessage("Place archived successfully.");
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminPageShell
      crumbs="Admin / Places"
      footer="KEMETRA · Curatorial workspace">
      <AdminPageHeader
        eyebrow="The heritage catalog"
        title="Places Management"
        description="Maintain the places, context and connections of Egypt’s heritage."
        count={`${places.length} places`}
        countNote="Database records"
        actionLabel="Add Place"
        onAction={() =>
          setDraft({
            ...emptyPlace,
            isNew: true,
          })
        }
      />

      <PlacesFilters filters={filters} onChange={changeFilter} />

      {loading && (
        <p
          role="status"
          className="mt-5 font-body text-sm text-muted-foreground">
          Loading places...
        </p>
      )}

      {saving && (
        <p
          role="status"
          className="mt-5 font-body text-sm text-muted-foreground">
          Saving changes...
        </p>
      )}

      {error && (
        <p role="alert" className="mt-5 font-body text-sm text-destructive">
          {error}
        </p>
      )}

      {message && (
        <p role="status" className="mt-5 font-body text-sm text-success">
          {message}
        </p>
      )}

      <p
        className="mt-7 font-body text-sm text-muted-foreground"
        aria-live="polite">
        {filtered.length === 0
          ? "No matching places"
          : `Showing ${start + 1}–${start + visible.length} of ${filtered.length} places`}
        {" · "}Draft records are not public.
      </p>

      <PlacesList
        places={visible}
        onEdit={editPlace}
        onArchive={toggleArchive}
        onDelete={deletePlace}
      />

      <AdminPagination
        page={page}
        totalPages={totalPages}
        onChange={setPage}
        label="Places pagination"
        summary={`Page ${page} of ${totalPages} · ${PER_PAGE} records per page`}
      />

      <PlaceEditorModal
        place={draft}
        onChange={(name, value) =>
          setDraft((current) =>
            current === null
              ? null
              : {
                  ...current,
                  [name]: value,
                },
          )
        }
        onSave={savePlace}
        onClose={closeEditor}
        onArchive={toggleArchive}
        onDelete={deletePlace}
      />
    </AdminPageShell>
  );
};

export default Places;
