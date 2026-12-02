import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Command } from "cmdk";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronRight, Clock, Package, Search, SearchX, X } from "lucide-react";
import { useApp } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import { DocThumb } from "@/components/brand/doc-card";
import { StatusBadge } from "@/components/brand/status";
import { Button, IconButton } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/states";
import { useL, useT } from "@/i18n";
import { searchAll } from "@/lib/search";
import { emit } from "@/lib/events";
import { cn } from "@/lib/cn";

const RECENT_KEY = "dlu.recentSearches";
const SUGGESTIONS = ["10th marksheet", "licence", "दसवीं", "12th", "placement", "apaar"];

function readRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) return parsed.filter(isString).slice(0, 5);
  } catch {
    // Ignore unreadable storage; recent searches are a convenience.
  }
  return ["pan", "sem 6"];
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function saveRecent(query: string) {
  try {
    const next = [
      query,
      ...readRecent().filter(function different(q) {
        return q !== query;
      }),
    ].slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Storage may be blocked; nothing to do.
  }
}

const itemClass =
  "flex min-h-16 cursor-pointer items-center gap-3.5 rounded-[14px] px-3 py-2.5 data-[selected=true]:bg-paper-2";
const groupClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:text-footnote [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-ink-2";

export function SearchPanel({
  onClose,
  basePath = "/m",
}: {
  onClose: () => void;
  basePath?: string;
}) {
  const t = useT();
  const l = useL();
  const navigate = useNavigate();
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  const [query, setQuery] = useState("");
  const [recent] = useState(readRecent);
  const results = useMemo(
    function run() {
      return searchAll(query, docs);
    },
    [query, docs],
  );
  const hasResults = results.docs.length + results.gettable.length + results.packs.length > 0;

  useEffect(
    function report() {
      if (query.trim().length < 2) return;
      const timer = window.setTimeout(function send() {
        emit("search.query", {
          query,
          docs: results.docs.length,
          gettable: results.gettable.length,
        });
      }, 500);
      return function cancel() {
        window.clearTimeout(timer);
      };
    },
    [query, results],
  );

  function openDoc(id: string) {
    saveRecent(query);
    navigate(`${basePath}/doc/${id}`);
  }
  function getType(typeId: string) {
    saveRecent(query);
    navigate(`${basePath}/get?type=${typeId}`);
  }
  function sharePack(bundleId: string) {
    saveRecent(query);
    onClose();
    openShare({ bundleId });
  }
  function clear() {
    setQuery("");
  }
  function renderSuggestion(text: string) {
    function apply() {
      setQuery(text);
    }
    return (
      <Chip key={text} onClick={apply}>
        {text}
      </Chip>
    );
  }
  function renderRecent(text: string) {
    function apply() {
      setQuery(text);
    }
    return (
      <Command.Item
        key={text}
        value={`recent-${text}`}
        onSelect={apply}
        className={cn(itemClass, "min-h-12")}
      >
        <Clock aria-hidden className="size-5 text-ink-3" strokeWidth={1.75} />
        <span className="flex-1 text-body">{text}</span>
        <ArrowUpRight aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />
      </Command.Item>
    );
  }

  return (
    <Command
      shouldFilter={false}
      label={t("search.placeholder")}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="flex items-center gap-2 px-4 pt-2 pb-3">
        <div className="flex h-13 min-w-0 flex-1 items-center gap-2.5 rounded-[16px] bg-surface px-4 shadow-1 ring-2 ring-focus">
          <Search aria-hidden className="size-5 shrink-0 text-ink-2" strokeWidth={1.75} />
          <Command.Input
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder={t("search.placeholder")}
            className="h-full min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-ink-3"
          />
          {query ? (
            <IconButton label={t("search.clear")} onClick={clear} className="-mr-2 size-9">
              <X />
            </IconButton>
          ) : null}
        </div>
        <Button variant="ghost" size="md" onClick={onClose} className="shrink-0 px-3">
          {t("common.cancel")}
        </Button>
      </div>

      {query.trim() === "" ? (
        <div className="px-5 pt-2 pb-1">
          <p className="pb-3 text-footnote font-semibold text-ink-2">{t("search.try")}</p>
          <div className="flex flex-wrap gap-2">{SUGGESTIONS.map(renderSuggestion)}</div>
        </div>
      ) : null}
      <Command.List className="min-h-0 flex-1 overflow-y-auto px-2 pb-6">
        {query.trim() === "" ? (
          <>
            {recent.length > 0 ? (
              <Command.Group heading={t("search.recent")} className={groupClass}>
                {recent.map(renderRecent)}
              </Command.Group>
            ) : null}
          </>
        ) : !hasResults ? (
          <EmptyState
            icon={<SearchX />}
            title={t("search.noneTitle", { q: query })}
            body={t("search.noneBody")}
          />
        ) : (
          <>
            {results.packs.length > 0 ? (
              <Command.Group heading={t("share.packs")} className={groupClass}>
                {results.packs.map(function renderPack(pack) {
                  function select() {
                    sharePack(pack.id);
                  }
                  return (
                    <Command.Item
                      key={pack.id}
                      value={`pack-${pack.id}`}
                      onSelect={select}
                      className={itemClass}
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-seal text-on-seal">
                        <Package aria-hidden className="size-5" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-body font-medium">{l(pack.name)}</p>
                        <p className="truncate text-caption text-ink-2">{l(pack.description)}</p>
                      </div>
                      <span className="text-footnote font-semibold text-seal">
                        {t("common.share")}
                      </span>
                    </Command.Item>
                  );
                })}
              </Command.Group>
            ) : null}
            {results.docs.length > 0 ? (
              <Command.Group heading={t("search.inLocker")} className={groupClass}>
                {results.docs.map(function renderDoc(doc, index) {
                  function select() {
                    openDoc(doc.id);
                  }
                  return (
                    <Command.Item
                      key={doc.id}
                      value={`doc-${doc.id}`}
                      onSelect={select}
                      className={itemClass}
                    >
                      <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.025 }}
                        className="contents"
                      >
                        <DocThumb doc={doc} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-body font-medium">{l(doc.title)}</p>
                          <p className="flex items-center gap-1.5 truncate text-caption text-ink-2">
                            {doc.issuerShort} <span aria-hidden>·</span>{" "}
                            <StatusBadge doc={doc} compact />
                          </p>
                        </div>
                        <ChevronRight
                          aria-hidden
                          className="size-5 text-ink-3"
                          strokeWidth={1.75}
                        />
                      </motion.span>
                    </Command.Item>
                  );
                })}
              </Command.Group>
            ) : null}
            {results.gettable.length > 0 ? (
              <Command.Group heading={t("search.canGet")} className={groupClass}>
                {results.gettable.map(function renderGettable(entry) {
                  function select() {
                    getType(entry.typeId);
                  }
                  return (
                    <Command.Item
                      key={entry.typeId}
                      value={`get-${entry.typeId}`}
                      onSelect={select}
                      className={itemClass}
                    >
                      <span className="grid h-9 w-13 shrink-0 place-items-center rounded-[8px] border-[1.5px] border-dashed border-line-strong text-ink-3">
                        +
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-body font-medium">{l(entry.title)}</p>
                        <p className="truncate text-caption text-ink-2">
                          {entry.issuers
                            .slice(0, 3)
                            .map(function shortName(i) {
                              return i.short;
                            })
                            .join(" · ")}
                        </p>
                      </div>
                      <span className="rounded-chip bg-seal-soft px-3 py-1.5 text-footnote font-semibold text-seal">
                        {t("search.get")}
                      </span>
                    </Command.Item>
                  );
                })}
              </Command.Group>
            ) : null}
          </>
        )}
      </Command.List>
    </Command>
  );
}

export function SearchScreen() {
  const navigate = useNavigate();
  function close() {
    navigate(-1);
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col pt-2">
      <SearchPanel onClose={close} />
    </div>
  );
}
