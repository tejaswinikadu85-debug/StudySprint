import {
  BookOpen,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  useDispatch,
} from "react-redux";

import {
  deleteNote,
  toggleNotePin,
} from "../../features/notes/notesSlice";

function formatUpdatedDate(
  dateValue,
) {
  return new Date(
    dateValue,
  ).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
}

function NoteCard({
  note,
  onEdit,
}) {
  const dispatch =
    useDispatch();

  function handlePin() {
    dispatch(
      toggleNotePin(
        note.id,
      ),
    );

    toast.success(
      note.pinned
        ? "Note unpinned."
        : "Note pinned.",
    );
  }

  function handleDelete() {
    const confirmed =
      window.confirm(
        `Delete "${note.title}"?`,
      );

    if (!confirmed) {
      return;
    }

    dispatch(
      deleteNote(note.id),
    );

    toast.success(
      "Note deleted.",
    );
  }

  return (
    <article
      className={[
        "flex h-full flex-col rounded-2xl border bg-white p-5 shadow-sm transition",
        note.pinned
          ? "border-blue-200 ring-1 ring-blue-100"
          : "border-slate-200 hover:border-blue-200 hover:shadow-md",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {note.pinned && (
              <Pin
                size={15}
                className="shrink-0 fill-blue-600 text-blue-600"
                aria-label="Pinned"
              />
            )}

            <h2 className="truncate font-semibold text-slate-900">
              {note.title}
            </h2>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
            <BookOpen size={13} />
            {note.subject}
          </span>
        </div>

        <button
          type="button"
          onClick={handlePin}
          aria-label={
            note.pinned
              ? `Unpin ${note.title}`
              : `Pin ${note.title}`
          }
          className={[
            "flex size-9 shrink-0 items-center justify-center rounded-lg transition",
            note.pinned
              ? "bg-blue-50 text-blue-600"
              : "text-slate-400 hover:bg-blue-50 hover:text-blue-600",
          ].join(" ")}
        >
          <Pin size={17} />
        </button>
      </div>

      <p className="mt-4 line-clamp-5 flex-1 whitespace-pre-line text-sm leading-6 text-slate-600">
        {note.content}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <p className="text-[11px] text-slate-400">
          Updated{" "}
          {formatUpdatedDate(
            note.updatedAt,
          )}
        </p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              onEdit(note);
            }}
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
            aria-label={`Edit ${note.title}`}
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            aria-label={`Delete ${note.title}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default NoteCard;