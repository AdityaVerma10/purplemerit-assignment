"use client";

import {
  Broadcast,
  Calendar,
  CaretRight,
  Clock,
  Phone,
  Sparkle,
  TrendUp,
  VideoCamera,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { DashButton } from "@/components/dashboard/DashButton";
import { Toast, useToast } from "@/components/ui/Toast";
import { api } from "@/lib/client/api";
import { cn } from "@/lib/cn";
import {
  REQUESTS,
  STATS,
  UPCOMING,
  kindLabel,
  rupees,
  type CallPhase,
  type CallRequest,
  type UpcomingCall,
} from "@/lib/bookings/data";
import { useAccepted, useDeclined } from "@/lib/bookings/store";
import { CancelAllModal, DeclineModal } from "./CallModals";
import { MoreMenu } from "./MoreMenu";
import { RequestPanel } from "./RequestPanel";

export function CallsDashboard({ phase }: { phase: CallPhase }) {
  const [declined, setDeclined] = useDeclined();
  const [accepted, setAccepted] = useAccepted();
  const [cancelled, setCancelled] = useState<string[]>([]);
  const [panelFor, setPanelFor] = useState<CallRequest | null>(null);
  const [declineFor, setDeclineFor] = useState<CallRequest | null>(null);
  const [cancelAll, setCancelAll] = useState(false);
  const { toast, show, hide } = useToast(6000);

  const pending = REQUESTS.filter((r) => !declined.includes(r.id) && !accepted.includes(r.id));
  const upcoming = useMemo<UpcomingCall[]>(() => {
    const fromAccepted = REQUESTS.filter((r) => accepted.includes(r.id)).map<UpcomingCall>((r) => ({
      id: r.id,
      name: r.name,
      avatar: r.avatar,
      kind: r.kind,
      minutes: r.minutes,
      price: r.price,
      dayLabel: r.when.slice(0, 3).toUpperCase(),
      dayNumber: Number(r.when.match(/Oct (\d+)/)?.[1] ?? 0),
      time: r.when.split(" · ")[1],
    }));
    return [...UPCOMING, ...fromAccepted]
      .filter((c) => !cancelled.includes(c.id))
      .sort((a, b) => a.dayNumber - b.dayNumber);
  }, [accepted, cancelled]);

  function accept(r: CallRequest) {
    setAccepted([...accepted, r.id]);
    setPanelFor(null);
    show(`Call confirmed · ${r.name.split(" ")[0]} has been notified`, {
      label: "Undo",
      onClick: () => setAccepted(accepted.filter((id) => id !== r.id)),
    });
  }

  async function confirmDecline(r: CallRequest, payload: { reason: string; message: string; sendLink: boolean }) {
    await api(`/api/bookings/requests/${r.id}/decline`, { body: payload });
    setDeclined([...declined, r.id]);
    setDeclineFor(null);
    setPanelFor(null);
    show(`Request declined · ${r.name.split(" ")[0]} is refunded ${rupees(r.price)}`, {
      label: "Undo",
      onClick: () => {
        setDeclined(declined.filter((id) => id !== r.id));
        void api(`/api/bookings/requests/${r.id}/decline`, { method: "DELETE" });
      },
    });
  }

  const next = upcoming.find((c) => c.isToday);

  return (
    <main className="flex flex-col gap-8 px-4 pb-12 pt-6 sm:px-10 sm:pt-8">
      <header className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <h1 className="text-2xl font-semibold leading-[31.2px] text-ink-900">Bookings</h1>
          <p className="text-sm leading-[18.2px] text-ink-600">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <Link
          href="/bookings/availability"
          className="inline-flex h-[42px] items-center gap-2 rounded-[10px] border border-line bg-white px-[18px] text-sm font-semibold leading-[18.2px] text-ink-900 transition-colors hover:bg-surface-paper"
        >
          <Calendar size={16} aria-hidden /> Manage availability &amp; Pricing
        </Link>
      </header>

      <section aria-label="Call stats" className="flex flex-col gap-6 lg:max-w-[1093px]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col gap-5 rounded-[7px] border border-line-muted bg-white px-2.5 pb-[17px] pt-2.5">
              <div className="flex h-16 gap-[5px] rounded bg-[#f5f5f5] p-1.5">
                <span className="flex size-[19px] shrink-0 items-center justify-center rounded bg-[#e5deeb]">
                  <Broadcast size={15} className="text-[#613584]" aria-hidden />
                </span>
                <div className="flex flex-col gap-[3px]">
                  <p className="text-[15px] leading-[21px] text-[#757575]">{s.label}</p>
                  <p className="text-lg font-semibold leading-5 text-black">{s.value}</p>
                </div>
              </div>
              <p className="flex items-center gap-1 text-base leading-[22.4px]">
                <TrendUp size={17} className="mx-0.5 text-success" aria-hidden />
                <span className="text-success">{s.delta}</span>
                <span className="text-[#757575]">from last week</span>
              </p>
            </div>
          ))}
        </div>
        <hr className="border-line-muted" />
      </section>

      <div className="flex flex-col gap-6 xl:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-6 xl:max-w-[736px]">
          <div className="flex justify-end">
            <a href="#past" className="flex items-center gap-1 text-sm font-medium leading-[18.2px] text-ink-800 hover:underline">
              Past calls <CaretRight size={12} aria-hidden />
            </a>
          </div>

          <section aria-labelledby="needs-response" className="flex flex-col gap-3">
            <SectionHead id="needs-response" title="NEEDS YOUR RESPONSE" count={pending.length}>
              <span className="hidden text-xs leading-[15.6px] text-ink-400 sm:inline">
                Unanswered requests expire after 48h, or 2h before the call
              </span>
            </SectionHead>
            {pending.length === 0 ? (
              <p className="rounded-[14px] border border-dashed border-line px-5 py-8 text-center text-sm text-ink-600">
                You’re all caught up — new requests will show up here.
              </p>
            ) : (
              pending.map((r) => (
                <RequestCard
                  key={r.id}
                  request={r}
                  onDetails={() => setPanelFor(r)}
                  onDecline={() => setDeclineFor(r)}
                  onAccept={() => accept(r)}
                />
              ))
            )}
          </section>

          <section aria-labelledby="upcoming" className="flex flex-col gap-3">
            <SectionHead id="upcoming" title="UPCOMING" count={upcoming.length} />
            {upcoming.length ? (
              <ul className="overflow-hidden rounded-[14px] border border-line">
                {upcoming.map((c, i) => (
                  <UpcomingRow
                    key={c.id}
                    call={c}
                    phase={c.isToday ? phase : "later"}
                    divider={i > 0}
                    onCancel={() => {
                      setCancelled([...cancelled, c.id]);
                      show(`Call with ${c.name.split(" ")[0]} cancelled · They’ll be refunded`);
                    }}
                  />
                ))}
              </ul>
            ) : (
              <p className="rounded-[14px] border border-dashed border-line px-5 py-8 text-center text-sm text-ink-600">
                No upcoming calls.
              </p>
            )}
            {upcoming.length ? (
              <div className="flex justify-center pt-[34px]">
                <DashButton variant="danger" size="md" className="h-[46px] px-5" onClick={() => setCancelAll(true)}>
                  Cancel all upcoming calls
                </DashButton>
              </div>
            ) : null}
          </section>
        </div>

        <aside className="flex w-full flex-col gap-4 xl:w-[340px] xl:pt-0" aria-label="Next call">
          {next ? <NextCallCard call={next} phase={phase} /> : null}
          <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
            <Sparkle size={16} className="shrink-0 text-ink-800" aria-hidden />
            <p className="flex-1 text-[13px] font-medium leading-[16.9px] text-ink-900">
              Your AI agent spoke with 2 brands — Zomato and Lenskart
            </p>
            <a href="#brands" className="flex shrink-0 items-center gap-1 text-[13px] font-semibold text-ink-900 hover:underline">
              View all <CaretRight size={12} aria-hidden />
            </a>
          </div>
        </aside>
      </div>

      {panelFor ? (
        <RequestPanel
          request={panelFor}
          onClose={() => setPanelFor(null)}
          onAccept={() => accept(panelFor)}
          onDecline={() => setDeclineFor(panelFor)}
        />
      ) : null}
      {declineFor ? (
        <DeclineModal
          request={declineFor}
          onClose={() => setDeclineFor(null)}
          onConfirm={(p) => confirmDecline(declineFor, p)}
        />
      ) : null}
      {cancelAll ? (
        <CancelAllModal
          count={upcoming.length}
          onClose={() => setCancelAll(false)}
          onConfirm={() => {
            setCancelled(upcoming.map((c) => c.id));
            setCancelAll(false);
            show("All upcoming calls cancelled · Everyone will be refunded");
          }}
        />
      ) : null}
      <Toast toast={toast} onDismiss={hide} />
    </main>
  );
}

function SectionHead({ id, title, count, children }: { id: string; title: string; count: number; children?: React.ReactNode }) {
  return (
    <div className="flex h-[18px] items-center gap-2">
      <h2 id={id} className="text-[11px] font-semibold leading-[14.3px] tracking-[0.6px] text-ink-600">
        {title}
      </h2>
      <span className="rounded-full bg-surface px-[7px] py-0.5 text-[11px] font-semibold leading-[14.3px] text-ink-900">{count}</span>
      <span className="flex-1" />
      {children}
    </div>
  );
}

function Avatar({ src, size = 24 }: { src: string; size?: number }) {
  return <Image src={src} alt="" width={size} height={size} className="shrink-0 rounded-full" style={{ width: size, height: size }} />;
}

function KindIcon({ kind, size }: { kind: "video" | "voice"; size: number }) {
  return kind === "video" ? (
    <VideoCamera size={size} className="shrink-0 text-[#666673]" aria-hidden />
  ) : (
    <Phone size={size} className="shrink-0 text-ink-800" aria-hidden />
  );
}

function RequestCard({
  request: r,
  onDetails,
  onDecline,
  onAccept,
}: {
  request: CallRequest;
  onDetails: () => void;
  onDecline: () => void;
  onAccept: () => void;
}) {
  return (
    <article className="flex flex-col gap-3.5 rounded-[14px] border border-line p-5" aria-label={`Request from ${r.name}`}>
      <div className="flex items-start gap-3.5">
        <div className="flex min-w-0 flex-1 gap-2">
          <Avatar src={r.avatar} />
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-semibold leading-[19.5px] text-ink-900">{r.name}</h3>
              <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium leading-[14.3px] text-ink-800">
                <KindIcon kind={r.kind} size={12} />
                {kindLabel(r.kind)} · {r.minutes} min
              </span>
            </div>
            <p className="text-[13px] leading-[16.9px] text-ink-600">
              {r.handle} · {r.context}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <p className="text-[15px] font-semibold leading-[19.5px] text-ink-900">{rupees(r.price)}</p>
          <span className="flex items-center gap-1.5 rounded-full bg-warning-bg px-2.5 py-1 text-[11px] font-medium leading-[14.3px] text-warning-text">
            <Clock size={11} aria-hidden /> Respond in {r.respondIn}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-1.5 text-[13px] font-medium leading-[16.9px] text-ink-800">
          <Calendar size={14} className="text-ink-600" aria-hidden /> {r.when}
        </p>
        {r.conflict ? (
          <p className="flex w-fit items-center gap-1.5 rounded-md bg-surface px-2 py-1 text-[11px] font-medium leading-[14.3px] text-ink-800">
            <Clock size={11} className="text-ink-800" aria-hidden /> {r.conflict}
          </p>
        ) : null}
      </div>
      <div className="flex items-center gap-2.5">
        <button type="button" onClick={onDetails} className="flex items-center gap-1 text-[13px] font-medium leading-[16.9px] text-ink-800 hover:underline">
          View details <CaretRight size={12} aria-hidden />
        </button>
        <span className="flex-1" />
        <DashButton variant="outline" onClick={onDecline}>
          Decline
        </DashButton>
        <DashButton variant="dark" onClick={onAccept}>
          Accept
        </DashButton>
      </div>
    </article>
  );
}

function UpcomingRow({
  call: c,
  phase,
  divider,
  onCancel,
}: {
  call: UpcomingCall;
  phase: CallPhase;
  divider: boolean;
  onCancel: () => void;
}) {
  return (
    <li className={cn("flex items-center gap-4 px-5 py-4", divider && "border-t border-line")}>
      <div
        className={cn(
          "flex size-[54px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px]",
          c.isToday ? "bg-ink-900" : "bg-surface",
        )}
      >
        <span className={cn("text-[10px] font-semibold leading-[13px] tracking-[0.5px]", c.isToday ? "text-ink-200" : "text-ink-400")}>
          {c.dayLabel}
        </span>
        <span className={cn("text-lg font-semibold leading-[23.4px]", c.isToday ? "text-white" : "text-ink-900")}>{c.dayNumber}</span>
      </div>
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <Avatar src={c.avatar} />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-sm font-semibold leading-[18.2px] text-ink-900">{c.name}</p>
          <p className="flex items-center gap-2 text-[13px] leading-[16.9px] text-ink-600">
            <KindIcon kind={c.kind} size={13} />
            <span className="truncate">
              {c.time} · {kindLabel(c.kind)} · {c.minutes} min · {rupees(c.price)}
            </span>
          </p>
        </div>
      </div>
      {c.isToday ? (
        phase === "live" ? (
          <>
            <span className="flex items-center gap-1.5 rounded-full bg-[#ffebeb] px-2.5 py-1.5 text-xs font-medium leading-[15.6px] text-[#be2828]">
              <span className="size-1.5 rounded-full bg-[#d94848]" /> Live
            </span>
            <DashButton variant="danger">
              <VideoCamera size={14} aria-hidden /> Join now
            </DashButton>
          </>
        ) : phase === "soon" ? (
          <>
            <span className="flex items-center gap-1.5 rounded-full bg-[#eafaf0] px-2.5 py-1.5 text-xs font-medium leading-[15.6px] text-success-strong">
              <Clock size={12} aria-hidden /> Starts in 8 min
            </span>
            <DashButton variant="dark">
              <VideoCamera size={14} aria-hidden /> Join
            </DashButton>
          </>
        ) : (
          <span className="hidden items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-xs font-medium leading-[15.6px] text-ink-800 sm:flex">
            <Clock size={12} aria-hidden /> Starts in 2h 15m
          </span>
        )
      ) : (
        <DashButton variant="outline" className="hidden sm:inline-flex">
          Details
        </DashButton>
      )}
      <MoreMenu name={c.name} onCancel={onCancel} />
    </li>
  );
}

function NextCallCard({ call, phase }: { call: UpcomingCall; phase: CallPhase }) {
  const first = call.name.split(" ")[0];
  const copy = {
    later: { chip: "Next call", when: "in 2h 15m", hint: "You can join 10 minutes before the call." },
    soon: { chip: "Next call", when: "in 8 min", hint: `Check your camera and mic in the lobby before ${first} joins.` },
    live: { chip: "Live now", when: "Started 2 min ago", hint: `${first} is waiting for you.` },
  }[phase];

  return (
    <section className="flex flex-col gap-3.5 rounded-[14px] bg-ink-900 p-5" aria-label="Next call">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-night px-2.5 py-1 text-[11px] font-medium leading-[14.3px] text-ink-200">{copy.chip}</span>
        <span className="flex-1" />
        <span className="text-xs font-medium leading-[15.6px] text-ink-200">{copy.when}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-night text-[15px] font-semibold text-white">
          {call.name[0]}
        </span>
        <div className="flex flex-col gap-[3px]">
          <p className="text-[15px] font-semibold leading-[19.5px] text-white">{call.name}</p>
          <p className="text-xs leading-[15.6px] text-ink-200">
            Today · 4:00 PM · {kindLabel(call.kind)} · {call.minutes} min
          </p>
        </div>
      </div>
      {phase === "later" ? (
        <DashButton variant="night" disabled className="w-full !cursor-default">
          Opens at 3:50 PM
        </DashButton>
      ) : phase === "soon" ? (
        <DashButton variant="light" className="w-full">
          Join call
        </DashButton>
      ) : (
        <DashButton variant="danger" className="w-full">
          Join now
        </DashButton>
      )}
      <p className="text-[11px] leading-[14.3px] text-ink-400">{copy.hint}</p>
    </section>
  );
}

