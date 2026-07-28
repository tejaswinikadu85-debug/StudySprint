import {
  LoaderCircle,
  X,
} from "lucide-react";
import {
  useEffect,
} from "react";
import toast from "react-hot-toast";
import {
  useForm,
} from "react-hook-form";
import {
  useDispatch,
} from "react-redux";

import {
  addNote,
  updateNote,
} from "../../features/notes/notesSlice";

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "History",
  "Geography",
  "Computer Science",
  "Other",
];

const emptyFormValues = {
  title: "",
  content: "",
  subject: "Mathematics",
  pinned: false,
};

function NoteFormModal({
  open,
  editingNote,
  onClose,
}) {
  const dispatch =
    useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues:
      emptyFormValues,

    mode: "onTouched",
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    if (editingNote) {
      reset({
        title:
          editingNote.title,

        content:
          editingNote.content,

        subject:
          editingNote.subject,

        pinned:
          editingNote.pinned,
      });

      return;
    }

    reset(
      emptyFormValues,
    );
  }, [
    editingNote,
    open,
    reset,
  ]);

  if (!open) {
    return null;
  }

  function onSubmit(data) {
    if (editingNote) {
      dispatch(
        updateNote({
          id: editingNote.id,

          changes: data,
        }),
      );

      toast.success(
        "Note updated.",
      );
    } else {
      dispatch(
        addNote(data),
      );

      toast.success(
        "Note created.",
      );
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close note form"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/50"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-form-title"
        className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="note-form-title"
              className="text-lg font-bold text-slate-900"
            >
              {editingNote
                ? "Edit note"
                : "Create a note"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Save useful study ideas and revision points.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit(
            onSubmit,
          )}
          className="space-y-4 p-5 sm:p-6"
        >
          <div>
            <label
              htmlFor="note-title"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Note title
            </label>

            <input
              id="note-title"
              type="text"
              placeholder="For example, quadratic formula"
              {...register(
                "title",
                {
                  required:
                    "Note title is required",

                  validate: (
                    value,
                  ) =>
                    value.trim()
                      .length >= 3 ||
                    "Enter at least 3 characters",
                },
              )}
              className={[
                "h-11 w-full rounded-xl border px-3.5 text-sm outline-none transition",
                errors.title
                  ? "border-red-400 focus:ring-4 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
              ].join(" ")}
            />

            {errors.title && (
              <p className="mt-1 text-xs text-red-600">
                {
                  errors.title
                    .message
                }
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="note-subject"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Subject
            </label>

            <select
              id="note-subject"
              {...register(
                "subject",
                {
                  required:
                    "Subject is required",
                },
              )}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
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
          </div>

          <div>
            <label
              htmlFor="note-content"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Note content
            </label>

            <textarea
              id="note-content"
              rows={8}
              placeholder="Write your study note..."
              {...register(
                "content",
                {
                  required:
                    "Note content is required",

                  validate: (
                    value,
                  ) =>
                    value.trim()
                      .length >= 10 ||
                    "Enter at least 10 characters",

                  maxLength: {
                    value: 1500,
                    message:
                      "Use no more than 1,500 characters",
                  },
                },
              )}
              className={[
                "w-full resize-y rounded-xl border px-3.5 py-3 text-sm leading-6 outline-none transition",
                errors.content
                  ? "border-red-400 focus:ring-4 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
              ].join(" ")}
            />

            {errors.content && (
              <p className="mt-1 text-xs text-red-600">
                {
                  errors.content
                    .message
                }
              </p>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              {...register(
                "pinned",
              )}
              className="size-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />

            <span className="text-sm text-slate-600">
              Pin this note
            </span>
          </label>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-70"
            >
              {isSubmitting && (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              )}

              {editingNote
                ? "Save Changes"
                : "Create Note"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default NoteFormModal;