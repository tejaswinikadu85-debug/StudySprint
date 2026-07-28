import {
  BookOpen,
  Layers3,
  Pin,
  Plus,
  RotateCcw,
  Search,
  StickyNote,
} from "lucide-react";
import {
  useState,
} from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import NoteCard from "../components/notes/NoteCard";
import NoteFormModal from "../components/notes/NoteFormModal";
import {
  clearNoteFilters,
  selectNoteFilters,
  selectNoteSortBy,
  selectNoteSubjects,
  selectNotesSummary,
  selectVisibleNotes,
  setNotePinnedFilter,
  setNoteSearchQuery,
  setNoteSortBy,
  setNoteSubjectFilter,
} from "../features/notes/notesSlice";

const summaryCards = [
  {
    key: "total",
    label: "Total notes",
    icon: StickyNote,
  },
  {
    key: "pinned",
    label: "Pinned notes",
    icon: Pin,
  },
  {
    key: "subjects",
    label: "Subjects",
    icon: Layers3,
  },
];

function Notes() {
  const dispatch =
    useDispatch();

  const notes = useSelector(
    selectVisibleNotes,
  );

  const filters = useSelector(
    selectNoteFilters,
  );

  const sortBy = useSelector(
    selectNoteSortBy,
  );

  const subjects = useSelector(
    selectNoteSubjects,
  );

  const summary = useSelector(
    selectNotesSummary,
  );

  const [
    noteFormOpen,
    setNoteFormOpen,
  ] = useState(false);

  const [
    editingNote,
    setEditingNote,
  ] = useState(null);

  function openNewNoteForm() {
    setEditingNote(null);
    setNoteFormOpen(true);
  }

  function openEditNoteForm(note) {
    setEditingNote(note);
    setNoteFormOpen(true);
  }

  function closeNoteForm() {
    setNoteFormOpen(false);
    setEditingNote(null);
  }

  return (
    <>
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Study notes
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Notes
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Save important concepts, revision points and useful study information.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewNoteForm}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <Plus size={18} />
            Create Note
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {summaryCards.map(
            (card) => {
              const Icon =
                card.icon;

              return (
                <article
                  key={card.key}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-500">
                        {card.label}
                      </p>

                      <p className="mt-1 text-2xl font-bold text-slate-900">
                        {
                          summary[
                            card.key
                          ]
                        }
                      </p>
                    </div>

                    <div className="hidden size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
                      <Icon size={20} />
                    </div>
                  </div>
                </article>
              );
            },
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[minmax(220px,1fr)_repeat(3,minmax(150px,auto))]">
            <label className="relative">
              <span className="sr-only">
                Search notes
              </span>

              <Search
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={
                  filters.searchQuery
                }
                onChange={(event) => {
                  dispatch(
                    setNoteSearchQuery(
                      event.target.value,
                    ),
                  );
                }}
                placeholder="Search notes..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <select
              aria-label="Filter notes by subject"
              value={
                filters.subject
              }
              onChange={(event) => {
                dispatch(
                  setNoteSubjectFilter(
                    event.target.value,
                  ),
                );
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="all">
                All subjects
              </option>

              {subjects.map(
                (subject) => (
                  <option
                    key={subject}
                    value={subject}
                  >
                    {subject}
                  </option>
                ),
              )}
            </select>

            <select
              aria-label="Filter pinned notes"
              value={
                filters.pinned
              }
              onChange={(event) => {
                dispatch(
                  setNotePinnedFilter(
                    event.target.value,
                  ),
                );
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="all">
                All notes
              </option>

              <option value="pinned">
                Pinned
              </option>

              <option value="unpinned">
                Not pinned
              </option>
            </select>

            <select
              aria-label="Sort notes"
              value={sortBy}
              onChange={(event) => {
                dispatch(
                  setNoteSortBy(
                    event.target.value,
                  ),
                );
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="updatedAt">
                Recently updated
              </option>

              <option value="createdAt">
                Recently created
              </option>

              <option value="title">
                Title
              </option>

              <option value="subject">
                Subject
              </option>
            </select>
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Showing {notes.length} note
              {notes.length === 1
                ? ""
                : "s"}
            </p>

            <button
              type="button"
              onClick={() => {
                dispatch(
                  clearNoteFilters(),
                );
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
            >
              <RotateCcw size={14} />
              Reset filters
            </button>
          </div>
        </div>

        {notes.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={
                  openEditNoteForm
                }
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <BookOpen size={23} />
            </div>

            <h2 className="mt-4 font-semibold text-slate-900">
              No notes found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Change the filters or create a new study note.
            </p>
          </div>
        )}
      </section>

      <NoteFormModal
        open={noteFormOpen}
        editingNote={editingNote}
        onClose={closeNoteForm}
      />
    </>
  );
}

export default Notes;