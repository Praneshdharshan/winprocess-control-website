import { asset } from "@/lib/asset";

// WIN-FIT Pipe Fittings – edit text here to change the pipe fittings range on the site.

const IMG = (id) => asset(`/images/products/pipe-fittings/${id}.jpg`);

const SPECS = {
  moc: "Stainless Steel / Carbon Steel / Alloy Steel / Nickel Alloy",
  size: '1/8" to 2"',
  ends: "NPT / BSP / BSPT / UNF / Metric",
  pressure: "Up to 10000 PSI",
};

export const PIPE_FITTING_GROUPS = [
  { id: "couplings", name: "Couplings" },
  { id: "elbows-tees-cross", name: "Elbow, Tees & Cross" },
  { id: "unions", name: "Union" },
];

const RAW = [
  {
    id: "half-coupling",
    group: "couplings",
    name: "Half Coupling",
    fn: "Threaded branch connection welded to a pipe or vessel",
    description: "Threaded at one end, with a plain end for welding to a pipe or vessel wall.",
    overview: "The Half Coupling is threaded at one end only. The plain end is welded to a pipe, header or vessel to give a threaded take-off for a gauge, valve or drain.",
    apps: ["Vessel & header take-offs", "Gauge connections", "Vent & drain points"],
  },
  {
    id: "full-coupling",
    group: "couplings",
    name: "Full Coupling",
    fn: "Joins two male threaded pipes of the same size",
    description: "Female threads at both ends to join two pipes of the same size in a straight line.",
    overview: "The Full Coupling has female threads at both ends and joins two male threaded pipes or nipples of the same size in a straight line.",
    apps: ["Joining pipe lengths", "Instrument hook-ups", "Utility lines"],
  },
  {
    id: "reducer-coupling",
    group: "couplings",
    name: "Reducer Coupling",
    fn: "Joins two male threaded pipes of different sizes",
    description: "Female threads of two different sizes to step a line up or down.",
    overview: "The Reducer Coupling has a different female thread size at each end, so a line can change size in a single fitting.",
    apps: ["Reducing line size at instruments", "Pump & equipment connections", "Utility lines"],
  },
  {
    id: "elbow",
    group: "elbows-tees-cross",
    name: "Elbow",
    fn: "90° change of direction",
    description: "Female threaded 90° elbow for turning a pipe line at a right angle.",
    overview: "The Elbow turns a threaded pipe line through 90°, with female threads at both ends.",
    apps: ["Process piping", "Instrument hook-ups", "Skid piping"],
  },
  {
    id: "equal-tee",
    group: "elbows-tees-cross",
    name: "Equal Tee",
    fn: "Three-way junction, all ends the same size",
    description: "Three female threaded ends of the same size for a branch at 90°.",
    overview: "The Equal Tee takes a 90° branch off a threaded pipe line, with all three female threaded ends the same size.",
    apps: ["Branch connections", "Gauge & vent take-offs", "Utility headers"],
  },
  {
    id: "unequal-tee",
    group: "elbows-tees-cross",
    name: "Unequal Tee",
    fn: "Three-way junction with a reduced branch",
    description: "Tee with a smaller branch than the run, for reduced take-offs.",
    overview: "The Unequal Tee has two run ends of the same size and a smaller female threaded branch, avoiding a separate reducer at the take-off.",
    apps: ["Small take-offs from larger lines", "Gauge connections", "Utility headers"],
  },
  {
    id: "cross",
    group: "elbows-tees-cross",
    name: "Cross",
    fn: "Four-way junction",
    description: "Four female threaded ends at 90° for joining four lines at one point.",
    overview: "The Cross joins four threaded pipe lines at 90° to one another in a single compact fitting.",
    apps: ["Distribution headers", "Manifolding lines", "Test rigs"],
  },
  {
    id: "union-3-pc",
    group: "unions",
    name: "Union – 3 Pc",
    fn: "Dismantling joint between two threaded pipes",
    description: "Three-piece union that lets a line be opened without turning the pipes.",
    overview: "The 3-piece Union has two female threaded ends held together by a union nut. Loosening the nut opens the line for maintenance without turning the connected pipes.",
    apps: ["Maintenance break points", "Pump & valve connections", "Skid piping"],
  },
];

export const PIPE_FITTINGS = RAW.map((v) => ({
  id: v.id,
  name: v.name,
  group: v.group,
  image: IMG(v.id),
  description: v.description,
  overview: v.overview,
  specs: [
    ["Type", v.name],
    ["Function", v.fn],
    ["Size", SPECS.size],
    ["End Connections", SPECS.ends],
    ["M.O.C", SPECS.moc],
    ["Pressure Rating", SPECS.pressure],
  ],
  features: ["Machined from certified bar stock or forgings", "NPT, BSP, BSPT, UNF and metric threads", "Special sizes and materials made to your drawing"],
  applications: v.apps,
}));
