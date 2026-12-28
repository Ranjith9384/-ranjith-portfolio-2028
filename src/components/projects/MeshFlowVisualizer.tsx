"use client";

import {
  Activity,
  AlertTriangle,
  Database,
  Play,
  Plus,
  RotateCcw,
  Server,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type JobStatus = "PENDING" | "QUEUED" | "RUNNING" | "RETRYING" | "COMPLETED";

interface SimJob {
  id: string;
  label: string;
  dependsOn?: string;
  status: JobStatus;
  workerId?: string;
  progress: number;
  retries: number;
}

interface SimWorker {
  id: string;
  name: string;
  healthy: boolean;
  heartbeatTick: number;
  currentJobId?: string;
}

interface LogEntry {
  id: number;
  time: string;
  tone: "info" | "warn" | "ok";
  message: string;
}

const INITIAL_WORKERS: SimWorker[] = [
  { id: "W1", name: "Worker-01", healthy: true, heartbeatTick: 0 },
  { id: "W2", name: "Worker-02", healthy: true, heartbeatTick: 0 },
  { id: "W3", name: "Worker-03", healthy: true, heartbeatTick: 0 },
];

const INITIAL_JOBS: SimJob[] = [
  { id: "J1", label: "ingest_payload", status: "QUEUED", progress: 0, retries: 0 },
  {
    id: "J2",
    label: "validate_schema",
    status: "QUEUED",
    progress: 0,
    retries: 0,
  },
  {
    id: "J3",
    label: "transform_batch",
    dependsOn: "J1",
    status: "PENDING",
    progress: 0,
    retries: 0,
  },
  {
    id: "J4",
    label: "aggregate_index",
    dependsOn: "J3",
    status: "PENDING",
    progress: 0,
    retries: 0,
  },
];

function stamp(sec: number) {
  return `t+${String(sec).padStart(2, "0")}s`;
}

export function MeshFlowVisualizer() {
  const [workers, setWorkers] = useState<SimWorker[]>(INITIAL_WORKERS);
  const [jobs, setJobs] = useState<SimJob[]>(INITIAL_JOBS);
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      time: "t+00s",
      tone: "info",
      message: "Scheduler booted · Redis queue & PostgreSQL ledger connected.",
    },
    {
      id: 2,
      time: "t+00s",
      tone: "info",
      message: "DAG registered: J1 → J3 → J4 (independent: J2).",
    },
  ]);

  const logIdRef = useRef(3);
  const nextJobRef = useRef(5);
  const workersRef = useRef(workers);
  const jobsRef = useRef(jobs);
  const tickRef = useRef(tick);

  workersRef.current = workers;
  jobsRef.current = jobs;
  tickRef.current = tick;

  const pushLog = (tone: LogEntry["tone"], message: string, sec: number) => {
    const entry: LogEntry = {
      id: logIdRef.current++,
      time: stamp(sec),
      tone,
      message,
    };
    setLogs((prev) => [entry, ...prev].slice(0, 8));
  };

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      const nextTick = tickRef.current + 1;
      setTick(nextTick);

      const nextWorkers = workersRef.current.map((w) => ({ ...w }));
      const nextJobs = jobsRef.current.map((j) => ({ ...j }));

      // 1. Advance running jobs on healthy workers
      nextJobs.forEach((job) => {
        if (job.status === "RUNNING" && job.workerId) {
          const worker = nextWorkers.find((w) => w.id === job.workerId);
          if (worker && worker.healthy) {
            job.progress = Math.min(100, job.progress + 34);
            worker.heartbeatTick = nextTick;
            if (job.progress >= 100) {
              job.status = "COMPLETED";
              job.workerId = undefined;
              worker.currentJobId = undefined;
              pushLog(
                "ok",
                `${job.id} (${job.label}) committed COMPLETED → PostgreSQL.`,
                nextTick
              );
            }
          }
        }
      });

      // 2. Promote PENDING jobs whose DAG prerequisite completed
      nextJobs.forEach((job) => {
        if (job.status === "PENDING" && job.dependsOn) {
          const dep = nextJobs.find((d) => d.id === job.dependsOn);
          if (dep && dep.status === "COMPLETED") {
            job.status = "QUEUED";
            pushLog(
              "info",
              `Dependency ${dep.id} satisfied · promoted ${job.id} → Redis queue.`,
              nextTick
            );
          }
        }
      });

      // 3. Assign QUEUED / RETRYING jobs to idle healthy workers
      nextWorkers.forEach((worker) => {
        if (!worker.healthy || worker.currentJobId) return;
        const candidate = nextJobs.find(
          (j) => j.status === "RETRYING" || j.status === "QUEUED"
        );
        if (candidate) {
          const wasRetry = candidate.status === "RETRYING";
          candidate.status = "RUNNING";
          candidate.workerId = worker.id;
          worker.currentJobId = candidate.id;
          worker.heartbeatTick = nextTick;
          pushLog(
            wasRetry ? "warn" : "info",
            `${worker.name} claimed ${candidate.id}${wasRetry ? " (recovered lease)" : ""} from Redis.`,
            nextTick
          );
        }
      });

      setWorkers(nextWorkers);
      setJobs(nextJobs);
    }, 1150);

    return () => window.clearInterval(interval);
  }, [running]);

  const toggleWorkerHealth = (workerId: string) => {
    const t = tickRef.current;
    const nextWorkers = workersRef.current.map((w) => ({ ...w }));
    const nextJobs = jobsRef.current.map((j) => ({ ...j }));
    const target = nextWorkers.find((w) => w.id === workerId);
    if (!target) return;

    if (target.healthy) {
      target.healthy = false;
      const interruptedId = target.currentJobId;
      target.currentJobId = undefined;
      pushLog(
        "warn",
        `Heartbeat timeout on ${target.name} — node marked FAILED.`,
        t
      );

      if (interruptedId) {
        const job = nextJobs.find((j) => j.id === interruptedId);
        if (job && job.status === "RUNNING") {
          job.status = "RETRYING";
          job.workerId = undefined;
          job.progress = 0;
          job.retries += 1;
          pushLog(
            "warn",
            `Stale lease reclaimed · ${job.id} requeued to Redis for redistribution.`,
            t
          );
        }
      }
    } else {
      target.healthy = true;
      target.heartbeatTick = t;
      pushLog("ok", `${target.name} rejoined pool · heartbeats healthy.`, t);
    }

    setWorkers(nextWorkers);
    setJobs(nextJobs);
  };

  const dispatchDagBatch = () => {
    const t = tickRef.current;
    const idA = `J${nextJobRef.current++}`;
    const idB = `J${nextJobRef.current++}`;
    setJobs((prev) => [
      ...prev,
      { id: idA, label: "compute_shard", status: "QUEUED", progress: 0, retries: 0 },
      {
        id: idB,
        label: "verify_checksum",
        dependsOn: idA,
        status: "PENDING",
        progress: 0,
        retries: 0,
      },
    ]);
    pushLog("info", `API dispatched ${idA} → ${idB} dependency pair.`, t);
  };

  const resetSim = () => {
    nextJobRef.current = 5;
    logIdRef.current = 3;
    setTick(0);
    setWorkers(INITIAL_WORKERS);
    setJobs(INITIAL_JOBS);
    setRunning(true);
    setLogs([
      {
        id: 1,
        time: "t+00s",
        tone: "info",
        message: "Simulation reset · fresh DAG enqueued.",
      },
    ]);
  };

  const queuedCount = jobs.filter(
    (j) => j.status === "QUEUED" || j.status === "RETRYING"
  ).length;
  const completedCount = jobs.filter((j) => j.status === "COMPLETED").length;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#080a0f]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0c0f16] px-5 py-3.5">
        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d6dce5]">
          <span
            className={`h-2 w-2 rounded-full ${
              running ? "bg-[#5b8def] animate-pulse" : "bg-[#686c75]"
            }`}
          />
          <span>MeshFlow Interactive Architecture Simulator</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={dispatchDagBatch}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#5b8def]/45 bg-[#5b8def]/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f4f4f5] transition-colors hover:bg-[#5b8def]/25"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            Dispatch Jobs
          </button>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d6dce5] transition-colors hover:border-white/30"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            {running ? "Pause" : "Resume"}
          </button>
          <button
            type="button"
            onClick={resetSim}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Architecture Pipeline */}
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Control Plane & Queue */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#5b8def]">
              <span>01 · API &amp; Redis Queue</span>
              <span>{queuedCount} Waiting</span>
            </div>
            <p className="mt-1.5 text-xs text-[#686c75]">
              Holds runnable &amp; recovered tasks until healthy Java workers pull them.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {jobs
                .filter((j) => j.status === "QUEUED" || j.status === "RETRYING")
                .map((j) => (
                  <span
                    key={j.id}
                    className={`rounded-md border px-2 py-1 font-mono text-[10px] ${
                      j.status === "RETRYING"
                        ? "border-[#c96a5b]/50 bg-[#c96a5b]/15 text-[#f4f4f5]"
                        : "border-[#5b8def]/40 bg-[#5b8def]/10 text-[#d6dce5]"
                    }`}
                  >
                    {j.id} {j.status === "RETRYING" ? "↻ RETRY" : ""}
                  </span>
                ))}
              {queuedCount === 0 ? (
                <span className="font-mono text-[10px] text-[#525660]">
                  Queue drained — dispatch more jobs to inspect flow.
                </span>
              ) : null}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c8a97e]">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>03 · PostgreSQL Ledger</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                <div className="text-base font-medium text-[#f4f4f5]">
                  {jobs.filter((j) => j.status === "PENDING").length}
                </div>
                <div className="text-[9px] uppercase text-[#686c75]">DAG Wait</div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                <div className="text-base font-medium text-[#5b8def]">
                  {jobs.filter((j) => j.status === "RUNNING").length}
                </div>
                <div className="text-[9px] uppercase text-[#686c75]">Running</div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                <div className="text-base font-medium text-[#7fa67a]">
                  {completedCount}
                </div>
                <div className="text-[9px] uppercase text-[#686c75]">Done</div>
              </div>
            </div>
          </div>
        </div>

        {/* Worker Pool with Click-to-Fail */}
        <div className="flex flex-col gap-3 lg:col-span-5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
            <span>02 · Worker Pool (Click to Fail / Recover)</span>
            <span className="text-[#c8a97e]">Fault Injection</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {workers.map((worker) => {
              const job = worker.currentJobId
                ? jobs.find((j) => j.id === worker.currentJobId)
                : undefined;

              return (
                <button
                  key={worker.id}
                  type="button"
                  onClick={() => toggleWorkerHealth(worker.id)}
                  className={`group w-full rounded-xl border p-4 text-left transition-all ${
                    worker.healthy
                      ? "border-white/[0.09] bg-[#0c1018] hover:border-[#c96a5b]/50"
                      : "border-[#c96a5b]/55 bg-[#c96a5b]/[0.08] hover:border-[#7fa67a]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {worker.healthy ? (
                        <Server className="h-4 w-4 text-[#5b8def]" aria-hidden="true" />
                      ) : (
                        <AlertTriangle
                          className="h-4 w-4 text-[#c96a5b]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-mono text-xs font-medium text-[#f4f4f5]">
                        {worker.name}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] ${
                        worker.healthy
                          ? "bg-[#7fa67a]/15 text-[#9bc196]"
                          : "bg-[#c96a5b]/20 text-[#e0897b]"
                      }`}
                    >
                      <Activity className="h-2.5 w-2.5" aria-hidden="true" />
                      {worker.healthy ? "Heartbeat OK" : "Failed · Click to Restore"}
                    </span>
                  </div>

                  {job ? (
                    <div className="mt-3">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[#d6dce5]">
                          Executing {job.id} · {job.label}
                        </span>
                        <span className="text-[#5b8def]">{job.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <div
                          className="h-full rounded-full bg-[#5b8def] transition-all duration-500"
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2.5 font-mono text-[10px] text-[#686c75]">
                      {worker.healthy
                        ? "Idle — polling Redis queue for runnable tasks. Click to simulate crash."
                        : "Offline — lease reclaimed, interrupted work redistributed to peers."}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Event Log */}
        <div className="flex flex-col rounded-xl border border-white/[0.08] bg-[#06080b] p-4 lg:col-span-3">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
            Recovery Event Stream
          </div>
          <ul className="space-y-2.5 overflow-hidden font-mono text-[10px] leading-relaxed">
            {logs.map((entry) => (
              <li
                key={entry.id}
                className="border-b border-white/[0.05] pb-2 last:border-b-0"
              >
                <span className="mr-1.5 text-[#5a5e68]">{entry.time}</span>
                <span
                  className={
                    entry.tone === "warn"
                      ? "text-[#e0897b]"
                      : entry.tone === "ok"
                      ? "text-[#9bc196]"
                      : "text-[#b6c0d1]"
                  }
                >
                  {entry.message}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* DAG Strip */}
      <div className="border-t border-white/[0.06] bg-[#07090d] px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
          <span className="mr-2 uppercase tracking-[0.16em] text-[#686c75]">
            Active Jobs:
          </span>
          {jobs.slice(-6).map((j) => (
            <span
              key={j.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[#d6dce5]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  j.status === "COMPLETED"
                    ? "bg-[#7fa67a]"
                    : j.status === "RUNNING"
                    ? "bg-[#5b8def]"
                    : j.status === "RETRYING"
                    ? "bg-[#c96a5b]"
                    : "bg-[#686c75]"
                }`}
              />
              {j.id}
              {j.dependsOn ? (
                <span className="text-[#686c75]">←{j.dependsOn}</span>
              ) : null}
              {j.retries > 0 ? (
                <span className="text-[#e0897b]">r{j.retries}</span>
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
