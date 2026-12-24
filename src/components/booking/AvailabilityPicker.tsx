"use client";

import { useActionState, useEffect, useState } from "react";
import { chooseStartTime, type ChooseStartTimeState } from "@/app/book/[token]/actions";

type Slot = { startAt: string; sunsetAt?: string };

const initialState: ChooseStartTimeState = {};

const TIME_ZONE = "America/Denver";

/** The Utah calendar day of an instant, as "2027-01-06". */
function dayKey(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Formats a plain calendar day or month key. Read as UTC so the visitor's own time zone can't shift it. */
function formatKey(key: string, options: Intl.DateTimeFormatOptions): string {
  const date = new Date(`${key.length === 7 ? `${key}-01` : key}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(date);
}

const longDay = (key: string) => formatKey(key, { weekday: "long", month: "long", day: "numeric" });

/** Every day of a month as keys, with empty cells first so the 1st lands under its weekday. */
function monthCells(month: string): (string | null)[] {
  const [year, m] = month.split("-").map(Number);
  const blanks = new Date(Date.UTC(year, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(year, m, 0)).getUTCDate();
  return [
    ...Array<null>(blanks).fill(null),
    ...Array.from({ length: days }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  ];
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function ContactLinks() {
  return (
    <>
      <a href="mailto:apexvisualsutah@gmail.com" className="underline hover:text-fg">
        Email
      </a>{" "}
      or{" "}
      <a href="tel:+18088664664" className="underline hover:text-fg">
        call
      </a>
    </>
  );
}

/* Shown in place of the times. The project is already saved and emailed by now, so nobody has to
   do anything else. */
function NoTimes({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-panel p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-bold">{heading}</h2>
      <p className="mt-3 text-fg-muted">{children}</p>
      <p className="mt-3 text-sm text-fg-muted">
        Need it sooner? <ContactLinks /> us.
      </p>
    </div>
  );
}

const MAX_SELECTED_TIMES = 2;

export default function AvailabilityPicker({ bookingToken }: { bookingToken: string }) {
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  // Null until the visitor picks one: the first open day and its month show by default.
  const [pickedDay, setPickedDay] = useState<string | null>(null);
  const [pickedMonth, setPickedMonth] = useState<string | null>(null);
  const [state, formAction, isPending] = useActionState(chooseStartTime, initialState);

  function toggleSelected(startAt: string) {
    setSelected((prev) => {
      if (prev.includes(startAt)) return prev.filter((s) => s !== startAt);
      if (prev.length >= MAX_SELECTED_TIMES) return prev;
      return [...prev, startAt];
    });
  }

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/bookings/${bookingToken}/availability`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load availability");
        return res.json();
      })
      .then((data: { slots: Slot[] }) => {
        if (!cancelled) setSlots(data.slots);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [bookingToken]);

  if (loadError) {
    return (
      <NoTimes heading="We'll Find a Time Together">
        We couldn&apos;t load open times right now, but your project came through. We&apos;ll work
        out a time when we send your quote.
      </NoTimes>
    );
  }

  if (!slots) {
    return <p className="text-sm text-fg-faint">Loading available times…</p>;
  }

  if (slots.length === 0) {
    return (
      <NoTimes heading="We'll Find a Time Together">
        There are no open times in the next 8 weeks, but your project came through. We&apos;ll
        work out a time when we send your quote.
      </NoTimes>
    );
  }

  const byDay = new Map<string, Slot[]>();
  for (const slot of slots) {
    const day = dayKey(new Date(slot.startAt));
    if (!byDay.has(day)) byDay.set(day, []);
    byDay.get(day)!.push(slot);
  }

  const openDays = Array.from(byDay.keys());
  const months = Array.from(new Set(openDays.map((day) => day.slice(0, 7))));
  const month = pickedMonth ?? months[0];
  const monthIndex = months.indexOf(month);
  const day = pickedDay ?? openDays[0];
  const selectedDays = new Set(selected.map((startAt) => dayKey(new Date(startAt))));
  const isFull = selected.length >= MAX_SELECTED_TIMES;

  function showMonth(next: string) {
    setPickedMonth(next);
    setPickedDay(openDays.find((d) => d.startsWith(next)) ?? null);
  }

  return (
    <form action={formAction} className="space-y-8">
      <input type="hidden" name="bookingToken" value={bookingToken} />
      <input type="hidden" name="startAt" value={selected[0] ?? ""} />
      <input type="hidden" name="startAtAlt" value={selected[1] ?? ""} />

      <p className="text-fg-muted">
        Already know when you&apos;d like to film? Pick a time or two that could work.
      </p>

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <div className="flex items-center justify-between">
            <MonthButton
              label="Previous month"
              disabled={monthIndex <= 0}
              onClick={() => showMonth(months[monthIndex - 1])}
            >
              ←
            </MonthButton>
            <p className="font-serif text-xl font-bold" aria-live="polite">
              {formatKey(month, { month: "long", year: "numeric" })}
            </p>
            <MonthButton
              label="Next month"
              disabled={monthIndex >= months.length - 1}
              onClick={() => showMonth(months[monthIndex + 1])}
            >
              →
            </MonthButton>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 text-center">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((name) => (
              <span key={name} aria-hidden="true" className="pb-1 text-xs text-fg-faint">
                {name}
              </span>
            ))}
            {monthCells(month).map((cell, i) => {
              if (!cell) return <span key={`blank-${i}`} />;
              const isOpen = byDay.has(cell);
              const isCurrent = cell === day;
              return (
                <button
                  key={cell}
                  type="button"
                  disabled={!isOpen}
                  aria-pressed={isOpen ? isCurrent : undefined}
                  aria-label={isOpen ? longDay(cell) : `${longDay(cell)}, nothing open`}
                  onClick={() => setPickedDay(cell)}
                  className={`relative flex h-11 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    isCurrent
                      ? "bg-fg text-bg"
                      : isOpen
                        ? "bg-panel text-fg hover:bg-fg/20"
                        : "text-fg/25"
                  }`}
                >
                  {Number(cell.slice(8))}
                  {selectedDays.has(cell) && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1.5 size-1 rounded-full ${isCurrent ? "bg-bg" : "bg-fg"}`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="font-serif text-xl font-bold md:leading-10" aria-live="polite">
            {longDay(day)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {byDay.get(day)?.map((slot) => {
              const isSelected = selected.includes(slot.startAt);
              return (
                <button
                  key={slot.startAt}
                  type="button"
                  aria-pressed={isSelected}
                  disabled={isFull && !isSelected}
                  onClick={() => toggleSelected(slot.startAt)}
                  title={
                    slot.sunsetAt
                      ? `Arrive at ${formatTime(new Date(slot.startAt))} to shoot golden-hour light — sunset is at ${formatTime(new Date(slot.sunsetAt))}`
                      : undefined
                  }
                  className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40 ${
                    isSelected
                      ? "border-fg bg-fg text-bg"
                      : slot.sunsetAt
                        ? "border-amber-500/40 text-amber-400 enabled:hover:border-amber-400"
                        : "border-border text-fg-muted enabled:hover:border-fg/40 enabled:hover:text-fg"
                  }`}
                >
                  {formatTime(new Date(slot.startAt))}
                  {slot.sunsetAt && ` — Sunset (${formatTime(new Date(slot.sunsetAt))})`}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selected.length > 0 && (
        <div className="border-t border-border pt-6" aria-live="polite">
          <p className="text-sm text-fg-muted">
            {isFull ? "Your two times. Remove one to change it." : "Your time. You can add one more as a backup."}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {selected.map((startAt) => {
              const when = `${formatKey(dayKey(new Date(startAt)), { weekday: "short", month: "short", day: "numeric" })}, ${formatTime(new Date(startAt))}`;
              return (
                <li key={startAt}>
                  <button
                    type="button"
                    aria-label={`Remove ${when}`}
                    onClick={() => toggleSelected(startAt)}
                    className="flex min-h-11 items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-fg/20"
                  >
                    {when}
                    <span aria-hidden="true">✕</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {state.error && <p className="text-sm text-fg">{state.error}</p>}

      <button
        type="submit"
        disabled={selected.length === 0 || isPending}
        className="w-full rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85 disabled:opacity-40 sm:w-auto"
      >
        {isPending ? "Requesting…" : selected.length === 2 ? "Request These Times" : "Request This Time"}
      </button>

      <p className="text-xs text-fg-faint">
        Don&apos;t see a time that works, or need a date further out than what&apos;s shown here?{" "}
        <ContactLinks /> and we&apos;ll find something.
      </p>
    </form>
  );
}

function MonthButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-full border border-border text-fg transition-colors enabled:hover:border-fg/40 disabled:opacity-30"
    >
      {children}
    </button>
  );
}
