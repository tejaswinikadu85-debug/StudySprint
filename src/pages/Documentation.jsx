import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  ExternalLink,
  GitBranch,
  Globe2,
  Image as ImageIcon,
  Link2,
  ListChecks,
  Menu,
  Printer,
  Search,
  X,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

import CodeBlock from "../components/documentation/CodeBlock";
import {
  documentationSections,
  projectProfile,
  screenshotPlaceholders,
} from "../data/documentationContent";
import { selectDocumentationOverview } from "../features/documentation/documentationSelectors";

import "../styles/documentation.css";

const SCROLL_OFFSET = 96;

function getBlockText(block) {
  const textParts = [];

  if (block.title) {
    textParts.push(block.title);
  }

  if (block.content) {
    textParts.push(block.content);
  }

  if (block.code) {
    textParts.push(block.code);
  }

  if (Array.isArray(block.columns)) {
    textParts.push(...block.columns);
  }

  if (Array.isArray(block.rows)) {
    block.rows.forEach((row) => {
      textParts.push(...row);
    });
  }

  if (Array.isArray(block.items)) {
    block.items.forEach((item) => {
      if (typeof item === "string") {
        textParts.push(item);
        return;
      }

      if (!item) {
        return;
      }

      textParts.push(
        item.title,
        item.content,
        item.challenge,
        item.solution,
      );
    });
  }

  return textParts
    .filter(Boolean)
    .join(" ");
}

function sectionMatchesSearch(
  section,
  searchQuery,
) {
  if (!searchQuery) {
    return false;
  }

  const sectionText = [
    section.number,
    section.title,
    section.description,
    ...section.blocks.map(
      getBlockText,
    ),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return sectionText.includes(
    searchQuery,
  );
}

function findScreenshot(title) {
  const lowerTitle =
    title.toLowerCase();

  return (
    screenshotPlaceholders.find(
      (screenshot) => {
        const screenshotTitle =
          screenshot.title.toLowerCase();

        return (
          screenshotTitle.includes(
            lowerTitle,
          ) ||
          lowerTitle.includes(
            screenshotTitle,
          )
        );
      },
    ) ?? {
      id: lowerTitle.replaceAll(
        " ",
        "-",
      ),

      title,

      description:
        "Add the relevant StudySprint screenshot here and describe what it demonstrates.",
    }
  );
}

function MetadataLink({
  href,
  icon: Icon,
  label,
}) {
  if (!href) {
    return (
      <div className="flex items-center gap-3 border-b border-slate-200 py-3">
        <Icon
          size={17}
          className="shrink-0 text-slate-400"
          aria-hidden="true"
        />

        <span className="text-sm text-slate-500">
          {label}: Add link
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 border-b border-slate-200 py-3">
      <Icon
        size={17}
        className="shrink-0 text-blue-600"
        aria-hidden="true"
      />

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-w-0 items-center gap-1.5 break-all text-sm font-medium text-blue-700 hover:underline"
      >
        {label}

        <ExternalLink
          size={13}
          className="shrink-0"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}

function SectionTitle({
  section,
}) {
  return (
    <header className="border-b border-slate-200 pb-5">
      <p className="text-sm font-semibold text-blue-600">
        Section {section.number}
      </p>

      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {section.number}.{" "}
        {section.title}
      </h2>

      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
        {section.description}
      </p>
    </header>
  );
}

function ParagraphBlock({
  content,
}) {
  return (
    <p className="text-[15px] leading-8 text-slate-700">
      {content}
    </p>
  );
}

function BulletBlock({
  title,
  items,
}) {
  return (
    <section>
      {title && (
        <h3 className="text-lg font-bold text-slate-900">
          {title}
        </h3>
      )}

      <ul
        className={[
          "space-y-2.5",
          title ? "mt-4" : "",
        ].join(" ")}
      >
        {items.map(
          (item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-start gap-3 text-[15px] leading-7 text-slate-700"
            >
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue-600" />

              <span>{item}</span>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}

function ComparisonBlock({
  columns,
  rows,
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[580px] border-collapse text-left">
        <thead>
          <tr>
            {columns.map(
              (column) => (
                <th
                  key={column}
                  className="border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-bold text-slate-900"
                >
                  {column}
                </th>
              ),
            )}
          </tr>
        </thead>

        <tbody>
          {rows.map(
            (row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map(
                  (
                    cell,
                    cellIndex,
                  ) => (
                    <td
                      key={`${rowIndex}-${cellIndex}`}
                      className={[
                        "border border-slate-300 px-4 py-3 text-sm leading-7",
                        cellIndex === 0
                          ? "font-semibold text-slate-900"
                          : "text-slate-700",
                      ].join(" ")}
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}

function FlowBlock({
  items,
}) {
  return (
    <div className="border-l-2 border-blue-200 pl-6">
      {items.map(
        (item, index) => (
          <div
            key={`${item}-${index}`}
            className="relative pb-7 last:pb-0"
          >
            <div className="absolute -left-[35px] top-0 flex size-6 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-4 ring-white">
              {index + 1}
            </div>

            <p className="text-[15px] font-medium leading-7 text-slate-800">
              {item}
            </p>

            {index <
              items.length - 1 && (
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-blue-500">
                Then
              </p>
            )}
          </div>
        ),
      )}
    </div>
  );
}

function ConceptsBlock({
  items,
}) {
  return (
    <div className="space-y-7">
      {items.map(
        (item, index) => (
          <section
            key={item.title}
            className="border-l-4 border-blue-600 pl-5"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {index + 1}.{" "}
              {item.title}
            </h3>

            <p className="mt-2 text-[15px] leading-8 text-slate-700">
              {item.content}
            </p>
          </section>
        ),
      )}
    </div>
  );
}

function ChecklistBlock({
  items,
}) {
  return (
    <div className="space-y-3">
      {items.map(
        (item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-start gap-3"
          >
            <CheckCircle2
              size={19}
              className="mt-1 shrink-0 text-green-600"
              aria-hidden="true"
            />

            <p className="text-[15px] leading-7 text-slate-700">
              {item}
            </p>
          </div>
        ),
      )}
    </div>
  );
}

function ScreenshotBlock({
  items,
}) {
  return (
    <div className="space-y-8">
      {items.map((title) => {
        const screenshot =
          findScreenshot(title);

        return (
          <figure
            key={screenshot.id}
            className="overflow-hidden border border-slate-300 bg-white"
          >
            <div className="flex min-h-72 items-center justify-center bg-slate-50 p-8">
              <div className="text-center">
                <ImageIcon
                  size={38}
                  className="mx-auto text-slate-300"
                  aria-hidden="true"
                />

                <p className="mt-4 font-semibold text-slate-600">
                  Insert{" "}
                  {screenshot.title}{" "}
                  screenshot
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Replace this placeholder with the final project image
                </p>
              </div>
            </div>

            <figcaption className="border-t border-slate-300 px-5 py-4">
              <p className="text-sm font-bold text-slate-900">
                Figure:{" "}
                {screenshot.title}
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                {
                  screenshot.description
                }
              </p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function ChallengesBlock({
  items,
}) {
  return (
    <div className="space-y-8">
      {items.map(
        (item, index) => (
          <section
            key={item.challenge}
          >
            <h3 className="text-lg font-bold text-slate-900">
              {index + 1}. Challenge:{" "}
              {item.challenge}
            </h3>

            <div className="mt-3 border-l-4 border-green-500 bg-green-50 px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                Solution
              </p>

              <p className="mt-2 text-[15px] leading-7 text-slate-700">
                {item.solution}
              </p>
            </div>
          </section>
        ),
      )}
    </div>
  );
}

function EditableBlock({
  content,
}) {
  return (
    <aside className="border-l-4 border-amber-500 bg-amber-50 px-5 py-4">
      <p className="font-bold text-slate-900">
        Personal writing required
      </p>

      <p className="mt-2 text-sm leading-7 text-slate-700">
        {content}
      </p>
    </aside>
  );
}

function DocumentationBlock({
  block,
}) {
  if (
    block.type === "paragraph"
  ) {
    return (
      <ParagraphBlock
        content={block.content}
      />
    );
  }

  if (
    block.type === "bullets"
  ) {
    return (
      <BulletBlock
        title={block.title}
        items={block.items}
      />
    );
  }

  if (
    block.type === "comparison"
  ) {
    return (
      <ComparisonBlock
        columns={block.columns}
        rows={block.rows}
      />
    );
  }

  if (block.type === "flow") {
    return (
      <FlowBlock
        items={block.items}
      />
    );
  }

  if (block.type === "code") {
    return (
      <CodeBlock
        title={block.title}
        language={
          block.language
        }
        code={block.code}
      />
    );
  }

  if (
    block.type === "concepts"
  ) {
    return (
      <ConceptsBlock
        items={block.items}
      />
    );
  }

  if (
    block.type === "checklist"
  ) {
    return (
      <ChecklistBlock
        items={block.items}
      />
    );
  }

  if (
    block.type === "screenshots"
  ) {
    return (
      <ScreenshotBlock
        items={block.items}
      />
    );
  }

  if (
    block.type === "challenges"
  ) {
    return (
      <ChallengesBlock
        items={block.items}
      />
    );
  }

  if (
    block.type === "editable"
  ) {
    return (
      <EditableBlock
        content={block.content}
      />
    );
  }

  return null;
}

function LiveReduxSnapshot({
  overview,
}) {
  const rows = [
    [
      "Tasks stored",
      overview.tasks.total,
    ],
    [
      "Completed tasks",
      overview.tasks.completed,
    ],
    [
      "Pending tasks",
      overview.tasks.pending,
    ],
    [
      "Overdue tasks",
      overview.tasks.overdue,
    ],
    [
      "Notes stored",
      overview.notes.total,
    ],
    [
      "Pinned notes",
      overview.notes.pinned,
    ],
    [
      "Week starts on",
      overview.settings.weekStartsOn,
    ],
    [
      "Compact task cards",
      overview.settings
        .compactTaskCards
        ? "Enabled"
        : "Disabled",
    ],
    [
      "Study-tip request",
      overview.studyTips.status,
    ],
  ];

  return (
    <section className="border border-blue-200 bg-blue-50 p-5">
      <h3 className="text-lg font-bold text-slate-900">
        Live StudySprint Redux snapshot
      </h3>

      <p className="mt-2 text-sm leading-7 text-slate-700">
        These values are selected from the actual Redux store and update
        automatically when StudySprint state changes.
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse bg-white text-left">
          <thead>
            <tr>
              <th className="border border-blue-200 px-4 py-3 text-sm font-bold text-slate-900">
                Redux value
              </th>

              <th className="border border-blue-200 px-4 py-3 text-sm font-bold text-slate-900">
                Current result
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map(
              ([label, value]) => (
                <tr key={label}>
                  <td className="border border-blue-200 px-4 py-3 text-sm font-medium text-slate-700">
                    {label}
                  </td>

                  <td className="border border-blue-200 px-4 py-3 text-sm font-semibold capitalize text-slate-900">
                    {value}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DocumentationSearch({
  searchQuery,
  onSearchChange,
  searchResults,
  onSelect,
}) {
  return (
    <div className="relative w-full">
      <label className="relative block">
        <span className="sr-only">
          Search documentation
        </span>

        <Search
          size={17}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />

        <input
          type="search"
          value={searchQuery}
          onChange={(event) => {
            onSearchChange(
              event.target.value,
            );
          }}
          placeholder="Search documentation..."
          className="h-10 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-9 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
            }}
            aria-label="Clear search"
            className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X
              size={15}
              aria-hidden="true"
            />
          </button>
        )}
      </label>

      {searchQuery && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
          {searchResults.length >
          0 ? (
            searchResults.map(
              (section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    onSelect(
                      section.id,
                    );
                  }}
                  className="flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-slate-50"
                >
                  <span className="shrink-0 text-xs font-bold text-blue-600">
                    {section.number}
                  </span>

                  <span>
                    <span className="block text-sm font-semibold text-slate-900">
                      {section.title}
                    </span>

                    <span className="mt-1 block text-xs leading-5 text-slate-500">
                      {
                        section.description
                      }
                    </span>
                  </span>
                </button>
              ),
            )
          ) : (
            <div className="px-3 py-5 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No matching sections
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Try Redux, tasks, selectors, CRUD or localStorage.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ContentsDialog({
  open,
  activeSection,
  onClose,
  onSelect,
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="documentation-print-hidden fixed inset-0 z-[100] flex justify-end">
      <button
        type="button"
        aria-label="Close table of contents"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]"
      />

      <aside className="relative z-10 h-full w-full max-w-md overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
          <div>
            <h2 className="font-bold text-slate-900">
              Table of Contents
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Jump to a documentation section
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contents"
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100"
          >
            <X
              size={19}
              aria-hidden="true"
            />
          </button>
        </div>

        <nav
          aria-label="Documentation table of contents"
          className="space-y-1 p-4"
        >
          {documentationSections.map(
            (section) => {
              const isActive =
                activeSection ===
                section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    onSelect(
                      section.id,
                    );
                  }}
                  aria-current={
                    isActive
                      ? "location"
                      : undefined
                  }
                  className={[
                    "flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left transition",
                    isActive
                      ? "bg-blue-50 text-blue-800"
                      : "text-slate-700 hover:bg-slate-50",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "shrink-0 text-xs font-bold",
                      isActive
                        ? "text-blue-600"
                        : "text-slate-400",
                    ].join(" ")}
                  >
                    {section.number}
                  </span>

                  <span>
                    <span className="block text-sm font-semibold">
                      {section.title}
                    </span>

                    <span className="mt-1 block text-xs leading-5 text-slate-500">
                      {
                        section.description
                      }
                    </span>
                  </span>
                </button>
              );
            },
          )}
        </nav>
      </aside>
    </div>
  );
}

function Documentation() {
  const navigate = useNavigate();

  const overview = useSelector(
    selectDocumentationOverview,
  );

  const contentRef = useRef(null);

  const [
    searchQuery,
    setSearchQuery,
  ] = useState("");

  const [
    activeSection,
    setActiveSection,
  ] = useState(
    documentationSections[0]?.id ??
      "",
  );

  const [
    readingProgress,
    setReadingProgress,
  ] = useState(0);

  const [
    contentsOpen,
    setContentsOpen,
  ] = useState(false);

  const normalisedSearch =
    searchQuery
      .trim()
      .toLowerCase();

  const searchResults =
    useMemo(() => {
      if (!normalisedSearch) {
        return [];
      }

      return documentationSections.filter(
        (section) =>
          sectionMatchesSearch(
            section,
            normalisedSearch,
          ),
      );
    }, [normalisedSearch]);

  const activeSectionTitle =
    documentationSections.find(
      (section) =>
        section.id ===
        activeSection,
    )?.title ??
    "Documentation";

  useEffect(() => {
    const previousTitle =
      document.title;

    document.title =
      "StudySprint Redux Toolkit Documentation";

    return () => {
      document.title =
        previousTitle;
    };
  }, []);

  useEffect(() => {
    if (!contentsOpen) {
      return undefined;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        setContentsOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape,
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape,
      );
    };
  }, [contentsOpen]);

  useEffect(() => {
    let animationFrameId = null;

    function updateScrollInformation() {
      const root =
        contentRef.current;

      if (!root) {
        return;
      }

      const rootRectangle =
        root.getBoundingClientRect();

      const rootTop =
        window.scrollY +
        rootRectangle.top;

      const rootBottom =
        rootTop +
        root.scrollHeight;

      const availableDistance =
        rootBottom -
        rootTop -
        window.innerHeight;

      const travelledDistance =
        window.scrollY -
        rootTop;

      const progress =
        availableDistance <= 0
          ? 100
          : (travelledDistance /
              availableDistance) *
            100;

      setReadingProgress(
        Math.min(
          Math.max(progress, 0),
          100,
        ),
      );

      const marker =
        window.scrollY +
        SCROLL_OFFSET +
        20;

      const sectionElements =
        root.querySelectorAll(
          "[data-documentation-section]",
        );

      let currentSection =
        documentationSections[0]
          ?.id ?? "";

      sectionElements.forEach(
        (element) => {
          const elementTop =
            window.scrollY +
            element.getBoundingClientRect()
              .top;

          if (elementTop <= marker) {
            currentSection =
              element.id;
          }
        },
      );

      setActiveSection(
        currentSection,
      );
    }

    function requestUpdate() {
      if (animationFrameId !== null) {
        return;
      }

      animationFrameId =
        window.requestAnimationFrame(
          () => {
            updateScrollInformation();
            animationFrameId = null;
          },
        );
    }

    updateScrollInformation();

    window.addEventListener(
      "scroll",
      requestUpdate,
      {
        passive: true,
      },
    );

    window.addEventListener(
      "resize",
      requestUpdate,
    );

    return () => {
      window.removeEventListener(
        "scroll",
        requestUpdate,
      );

      window.removeEventListener(
        "resize",
        requestUpdate,
      );

      if (
        animationFrameId !== null
      ) {
        window.cancelAnimationFrame(
          animationFrameId,
        );
      }
    };
  }, []);

  function handleBack() {
    const historyIndex =
      window.history.state?.idx;

    if (
      typeof historyIndex ===
        "number" &&
      historyIndex > 0
    ) {
      navigate(-1);
      return;
    }

    navigate("/dashboard");
  }

  function scrollToSection(
    sectionId,
  ) {
    const section =
      document.getElementById(
        sectionId,
      );

    if (!section) {
      return;
    }

    const sectionTop =
      window.scrollY +
      section.getBoundingClientRect()
        .top -
      SCROLL_OFFSET;

    window.scrollTo({
      top: sectionTop,
      behavior: "smooth",
    });

    setContentsOpen(false);
    setSearchQuery("");
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handlePrint() {
    setContentsOpen(false);
    setSearchQuery("");

    window.requestAnimationFrame(
      () => {
        window.requestAnimationFrame(
          () => {
            window.print();
          },
        );
      },
    );
  }

  return (
    <div className="documentation-content min-h-screen bg-slate-100">
      <header className="documentation-print-hidden sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-[1200px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <ArrowLeft
              size={17}
              aria-hidden="true"
            />

            <span className="hidden sm:inline">
              Back
            </span>
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-slate-900">
              StudySprint Documentation
            </p>

            <p className="truncate text-xs text-slate-500">
              {activeSectionTitle}
            </p>
          </div>

          <div className="hidden w-full max-w-sm md:block">
            <DocumentationSearch
              searchQuery={searchQuery}
              onSearchChange={
                setSearchQuery
              }
              searchResults={
                searchResults
              }
              onSelect={
                scrollToSection
              }
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setContentsOpen(true);
            }}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <Menu
              size={17}
              aria-hidden="true"
            />

            <span className="hidden lg:inline">
              Contents
            </span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <Printer
              size={17}
              aria-hidden="true"
            />

            <span className="hidden lg:inline">
              Print
            </span>
          </button>
        </div>

        <div
          role="progressbar"
          aria-label="Documentation reading progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={Math.round(
            readingProgress,
          )}
          className="h-1 bg-slate-100"
        >
          <div
            className="h-full bg-blue-600 transition-[width]"
            style={{
              width: `${readingProgress}%`,
            }}
          />
        </div>
      </header>

      <ContentsDialog
        open={contentsOpen}
        activeSection={
          activeSection
        }
        onClose={() => {
          setContentsOpen(false);
        }}
        onSelect={
          scrollToSection
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="documentation-print-hidden mb-6 md:hidden">
          <DocumentationSearch
            searchQuery={searchQuery}
            onSearchChange={
              setSearchQuery
            }
            searchResults={
              searchResults
            }
            onSelect={
              scrollToSection
            }
          />
        </div>

        <main
          id="printable-documentation"
          ref={contentRef}
          className="space-y-8"
        >
          <article className="documentation-page documentation-cover flex flex-col justify-between">
            <div>
              <div className="border-b-4 border-blue-600 pb-7">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">
                  Mini Hackathon Project
                </p>

                <h1 className="mt-8 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                  {
                    projectProfile.documentationTitle
                  }
                </h1>

                <p className="mt-5 text-2xl font-semibold text-slate-600">
                  {
                    projectProfile.projectName
                  }
                </p>
              </div>

              <div className="mt-14">
                <BookOpen
                  size={56}
                  strokeWidth={1.5}
                  className="text-blue-600"
                  aria-hidden="true"
                />

                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                  A complete project report explaining the Redux Toolkit
                  architecture, implementation, data flow, CRUD operations,
                  challenges and learning outcomes of StudySprint.
                </p>
              </div>
            </div>

            <div className="mt-16">
              <dl className="grid gap-x-8 sm:grid-cols-2">
                <div className="border-b border-slate-200 py-3">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Student name
                  </dt>

                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {
                      projectProfile.studentName
                    }
                  </dd>
                </div>

                <div className="border-b border-slate-200 py-3">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Course or institute
                  </dt>

                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {
                      projectProfile.instituteName
                    }
                  </dd>
                </div>

                <div className="border-b border-slate-200 py-3">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Submission date
                  </dt>

                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {
                      projectProfile.submissionDate
                    }
                  </dd>
                </div>

                <div className="border-b border-slate-200 py-3">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Technology
                  </dt>

                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    React and Redux Toolkit
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <MetadataLink
                  href={
                    projectProfile.githubUrl
                  }
                  icon={GitBranch}
                  label="GitHub repository"
                />

                <MetadataLink
                  href={
                    projectProfile.liveProjectUrl
                  }
                  icon={Globe2}
                  label="Live project"
                />

                <MetadataLink
                  href={
                    projectProfile.notionUrl
                  }
                  icon={Link2}
                  label="Notion documentation"
                />
              </div>
            </div>
          </article>

          <article className="documentation-page documentation-table-of-contents">
            <header className="border-b border-slate-300 pb-5">
              <p className="text-sm font-semibold text-blue-600">
                Document navigation
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-950">
                Table of Contents
              </h2>
            </header>

            <div className="mt-8 columns-1 gap-10 md:columns-2">
              {documentationSections.map(
                (section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => {
                      scrollToSection(
                        section.id,
                      );
                    }}
                    className="documentation-toc-entry mb-2 flex w-full break-inside-avoid items-end gap-2 border-b border-dotted border-slate-300 py-2 text-left transition hover:text-blue-700"
                  >
                    <span className="shrink-0 text-sm font-bold text-blue-700">
                      {section.number}.
                    </span>

                    <span className="text-sm font-medium text-slate-800">
                      {section.title}
                    </span>

                    <span className="mb-1 min-w-5 flex-1 border-b border-dotted border-slate-300" />

                    <ChevronRight
                      size={14}
                      className="shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                  </button>
                ),
              )}
            </div>

            <aside className="mt-10 border-l-4 border-blue-600 bg-blue-50 px-5 py-4">
              <h3 className="font-bold text-slate-900">
                About this documentation
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-700">
                This report connects every Redux Toolkit concept to the
                actual StudySprint implementation. It is not a generic Redux
                article.
              </p>
            </aside>
          </article>

          {documentationSections.map(
            (section) => (
              <article
                id={section.id}
                key={section.id}
                data-documentation-section
                className="documentation-page documentation-section"
              >
                <SectionTitle
                  section={section}
                />

                <div className="mt-8 space-y-8">
                  {section.id ===
                    "redux-implementation" && (
                    <LiveReduxSnapshot
                      overview={overview}
                    />
                  )}

                  {section.blocks.map(
                    (
                      block,
                      blockIndex,
                    ) => (
                      <DocumentationBlock
                        key={`${section.id}-${blockIndex}`}
                        block={block}
                      />
                    ),
                  )}
                </div>

                <footer className="documentation-page-footer mt-12 flex items-center justify-between border-t border-slate-200 pt-5 text-xs text-slate-400">
                  <span>
                    StudySprint Redux Toolkit Documentation
                  </span>

                  <span>
                    Section{" "}
                    {section.number}
                  </span>
                </footer>
              </article>
            ),
          )}

          <article className="documentation-page documentation-print-hidden">
            <div className="flex items-start gap-4">
              <ListChecks
                size={26}
                className="mt-1 shrink-0 text-green-600"
                aria-hidden="true"
              />

              <div>
                <h2 className="text-2xl font-bold text-slate-950">
                  Final Documentation Review
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-700">
                  Before submission, replace all profile placeholders, add
                  genuine screenshots, complete the personal reflection and
                  verify that the GitHub and deployment links work.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "Cover page details are complete",
                    "All twenty required sections are present",
                    "Code examples match the real StudySprint project",
                    "Project screenshots have been added",
                    "Personal learning reflection has been rewritten",
                    "GitHub and deployment links work",
                    "References contain genuine learning resources",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >
                      <Circle
                        size={17}
                        className="mt-1 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />

                      <span className="text-sm leading-7 text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </main>
      </div>

      {readingProgress > 12 && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Return to top"
          className="documentation-print-hidden fixed bottom-5 right-5 z-40 flex size-11 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          <ArrowUp
            size={18}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}

export default Documentation;