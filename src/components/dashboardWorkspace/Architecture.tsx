"use client";

import { Boxes, Database, ShieldCheck, Globe, Server, MessageSquare, Cpu, Cloud } from "lucide-react";

type Component = { name: string; type?: string; technology?: string; responsibility?: string };
type FlowEdge = { step?: number; from_component: string; to_component: string; data?: string };

type CategoryKey = "security" | "frontend" | "backend" | "messaging" | "workers" | "database" | "infrastructure" | "other";

const CATEGORY_META: Record<CategoryKey, { label: string; icon: any; accent: string; text: string; ring: string }> = {
  security:       { label: "Security & Identity", icon: ShieldCheck,    accent: "border-rose-400/40",    text: "text-rose-300",    ring: "bg-rose-400/10" },
  frontend:       { label: "Frontend",             icon: Globe,         accent: "border-cyan-400/40",    text: "text-cyan-300",    ring: "bg-cyan-400/10" },
  backend:        { label: "Backend",              icon: Server,        accent: "border-emerald-400/40", text: "text-emerald-300", ring: "bg-emerald-400/10" },
  messaging:      { label: "Message bus",          icon: MessageSquare, accent: "border-amber-400/40",   text: "text-amber-300",   ring: "bg-amber-400/10" },
  workers:        { label: "Workers",              icon: Cpu,           accent: "border-teal-400/40",    text: "text-teal-300",    ring: "bg-teal-400/10" },
  database:       { label: "Database",             icon: Database,      accent: "border-violet-400/40",  text: "text-violet-300",  ring: "bg-violet-400/10" },
  infrastructure: { label: "Infrastructure",       icon: Cloud,         accent: "border-orange-400/40",  text: "text-orange-300",  ring: "bg-orange-400/10" },
  other:          { label: "Service",              icon: Boxes,         accent: "border-zinc-400/40",    text: "text-zinc-300",    ring: "bg-zinc-400/10" },
};

// ---- layout constants (fixed, deterministic — no DOM measurement) ----
const NODE_W = 176;
const NODE_H = 68;
const COL_GAP = 84;
const ROW_GAP = 28;
const COL_W = NODE_W + COL_GAP;
const PAD = 40;

function categorize(component: Component): CategoryKey {
  const s = `${component.type || ""} ${component.name || ""} ${component.technology || ""}`.toLowerCase();
  if (/(auth|oauth|oidc|jwt|identity|token|iam)/.test(s)) return "security";
  if (/(frontend|web app|\bui\b|react|vue|angular|client)/.test(s)) return "frontend";
  if (/(queue|bus|kafka|rabbitmq|\bsqs\b|\bsns\b|event)/.test(s)) return "messaging";
  if (/(worker|job|consumer|cron)/.test(s)) return "workers";
  if (/(\bdb\b|database|postgres|mysql|mongo|redis|storage|\bs3\b|cache)/.test(s)) return "database";
  if (/(vpc|load balancer|\bcdn\b|cloudfront|infra|cloud|network|gateway)/.test(s)) return "infrastructure";
  if (/(\bapi\b|service|backend|graphql|rest|billing|user)/.test(s)) return "backend";
  return "other";
}

function isAuthEdge(edge: FlowEdge): boolean {
  return /(auth|token|validate|credential|session)/i.test(edge.data || "") ||
    /(auth|identity)/i.test(`${edge.from_component} ${edge.to_component}`);
}

type Placed = { name: string; x: number; y: number; layer: number; category: CategoryKey };

function computeLayout(components: Component[], edges: FlowEdge[]) {
  const names = components.map((c) => c.name).filter(Boolean);
  const nameSet = new Set(names);
  const validEdges = edges.filter((e) => nameSet.has(e.from_component) && nameSet.has(e.to_component));

  // longest-path layering (stable for DAGs, capped iteration for cycles)
  const layer: Record<string, number> = {};
  names.forEach((n) => (layer[n] = 0));
  for (let i = 0; i < names.length; i++) {
    let changed = false;
    validEdges.forEach((e) => {
      if (layer[e.to_component] < layer[e.from_component] + 1) {
        layer[e.to_component] = layer[e.from_component] + 1;
        changed = true;
      }
    });
    if (!changed) break;
  }

  // compact raw layer numbers into consecutive column indices
  const uniqueLayers = Array.from(new Set(names.map((n) => layer[n]))).sort((a, b) => a - b);
  const colIndex: Record<number, number> = {};
  uniqueLayers.forEach((l, i) => (colIndex[l] = i));

  const columns: string[][] = uniqueLayers.map(() => []);
  names.forEach((n) => columns[colIndex[layer[n]]].push(n));

  const maxRows = Math.max(...columns.map((c) => c.length), 1);
  const byName = new Map(components.map((c) => [c.name, c]));

  const placed: Placed[] = [];
  columns.forEach((col, ci) => {
    const offsetY = ((maxRows - col.length) * (NODE_H + ROW_GAP)) / 2;
    col.forEach((name, ri) => {
      placed.push({
        name,
        x: PAD + ci * COL_W,
        y: PAD + offsetY + ri * (NODE_H + ROW_GAP),
        layer: ci,
        category: categorize(byName.get(name) || { name }),
      });
    });
  });

  const width = PAD * 2 + columns.length * COL_W - COL_GAP + NODE_W - NODE_W; // = PAD*2 + (cols-1)*COL_W + NODE_W
  const height = PAD * 2 + maxRows * (NODE_H + ROW_GAP) - ROW_GAP;

  return { placed, width: PAD * 2 + (columns.length - 1) * COL_W + NODE_W, height, validEdges };
}

function elbowPath(from: Placed, to: Placed): string {
  const fx = from.x, fy = from.y, tx = to.x, ty = to.y;

  if (tx > fx) {
    // forward flow: right edge of source -> left edge of target
    const sx = fx + NODE_W, sy = fy + NODE_H / 2;
    const ex = tx, ey = ty + NODE_H / 2;
    const midX = sx + (ex - sx) / 2;
    return `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ey} L ${ex} ${ey}`;
  }
  if (tx === fx) {
    // same column: bottom of source -> top of target (or reverse)
    const down = ty > fy;
    const sx = fx + NODE_W / 2, sy = down ? fy + NODE_H : fy;
    const ex = tx + NODE_W / 2, ey = down ? ty : ty + NODE_H;
    const midY = sy + (ey - sy) / 2;
    return `M ${sx} ${sy} L ${sx} ${midY} L ${ex} ${midY} L ${ex} ${ey}`;
  }
  // backward edge: route beneath both nodes
  const sx = fx + NODE_W / 2, sy = fy + NODE_H;
  const ex = tx + NODE_W / 2, ey = ty + NODE_H;
  const dropY = Math.max(sy, ey) + 30;
  return `M ${sx} ${sy} L ${sx} ${dropY} L ${ex} ${dropY} L ${ex} ${ey}`;
}

export default function Architecture({ architecture }: { architecture: any }) {
  const components: Component[] = Array.isArray(architecture?.components) ? architecture.components : [];
  const edges: FlowEdge[] = normaliseFlow(architecture?.data_flow, components);
  const { placed, width, height, validEdges } = computeLayout(components, edges);
  const byName = new Map(placed.map((p) => [p.name, p]));
  const componentByName = new Map(components.map((c) => [c.name, c]));

  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/10 p-2 text-cyan-300"><Boxes size={22} /></div>
            <h2 className="text-2xl font-bold text-white">System Architecture Flowchart</h2>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            Follow each request, service handoff, and data exchange from start to finish.
          </p>
        </div>
        {architecture?.architectural_pattern && (
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
            {architecture.architectural_pattern}
          </span>
        )}
      </div>

      <div
        className="overflow-x-auto rounded-2xl border border-cyan-400/15 p-6"
        style={{ background: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px) 0 0 / 20px 20px, #080d17" }}
      >
        <svg width={width} height={height} style={{ display: "block", minWidth: "100%" }}>
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="rgba(103,232,249,0.7)" />
            </marker>
            <marker id="arrow-auth" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="rgba(251,113,133,0.7)" />
            </marker>
          </defs>

          {/* connectors — drawn first, sit behind nodes */}
          {validEdges.map((edge, i) => {
            const from = byName.get(edge.from_component);
            const to = byName.get(edge.to_component);
            if (!from || !to) return null;
            const auth = isAuthEdge(edge);
            return (
              <path
                key={`${edge.from_component}-${edge.to_component}-${i}`}
                d={elbowPath(from, to)}
                fill="none"
                stroke={auth ? "rgba(251,113,133,0.55)" : "rgba(103,232,249,0.55)"}
                strokeWidth={1.75}
                strokeDasharray={auth ? "5 4" : undefined}
                markerEnd={auth ? "url(#arrow-auth)" : "url(#arrow)"}
              />
            );
          })}

          {/* nodes */}
          {placed.map((p) => {
            const meta = CATEGORY_META[p.category];
            const component = componentByName.get(p.name);
            return (
              <foreignObject key={p.name} x={p.x} y={p.y} width={NODE_W} height={NODE_H}>
                <div
                  className={`h-full w-full rounded-xl border ${meta.accent} ${meta.ring} px-3 py-2 backdrop-blur-sm`}
                  title={component?.responsibility || ""}
                >
                  <div className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide ${meta.text}`}>
                    <meta.icon size={11} /> {meta.label}
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-white">{p.name}</p>
                  {component?.technology && (
                    <p className="truncate text-[11px] text-zinc-400">{component.technology}</p>
                  )}
                </div>
              </foreignObject>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center gap-4 text-[11px] text-zinc-500">
        <span className="flex items-center gap-1.5"><span className="h-px w-5 bg-cyan-400/60" /> data flow</span>
        <span className="flex items-center gap-1.5"><span className="h-px w-5 border-t border-dashed border-rose-400/60" /> auth / validation</span>
      </div>

      {architecture?.authentication_and_security?.length > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/15 bg-emerald-400/5 p-4">
          <ShieldCheck className="mt-0.5 shrink-0 text-emerald-300" size={19} />
          <p className="text-sm leading-6 text-zinc-300">{architecture.authentication_and_security.join(" · ")}</p>
        </div>
      )}
    </section>
  );
}

function normaliseFlow(dataFlow: any, components: Component[]): FlowEdge[] {
  if (Array.isArray(dataFlow) && dataFlow.length) {
    return dataFlow.map((item, index) => ({
      step: Number(item?.step) || index + 1,
      from_component: String(item?.from_component || ""),
      to_component: String(item?.to_component || ""),
      data: String(item?.data || ""),
    }));
  }
  const names = components.map((c) => c.name).filter(Boolean);
  return names.slice(0, -1).map((from, index) => ({
    step: index + 1,
    from_component: from,
    to_component: names[index + 1],
    data: "",
  }));
}