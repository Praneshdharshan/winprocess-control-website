import { asset } from "@/lib/asset";

// WIN-FIT Pipe Nipples, Plugs / Caps / Bushes and Branch Outlets – edit text here to change these ranges on the site.

const MOC = "Stainless Steel / Carbon Steel / Alloy Steel / Nickel Alloy";
const THREADS = "NPT / BSP / BSPT";
const CLASS = "Class 3000 / Class 6000";
const SCHEDULE = "SCH 40 to SCH XXS";

export const build = (folder, features, items) =>
  items.map((v) => ({
    id: v.id,
    name: v.name,
    group: v.group,
    image: asset(`/images/products/${folder}/${v.id}.jpg`),
    description: v.description,
    overview: v.overview,
    specs: [
      ["Type", v.name],
      ["Function", v.fn],
      ["Size", v.size || '1/8" to 2"'],
      ["End Connections", v.ends],
      ["M.O.C", MOC],
      ["Pressure Rating", v.pressure],
      ["Standard", v.standard],
    ],
    features,
    applications: v.apps,
  }));

export const PIPE_NIPPLE_GROUPS = [
  { id: "hex-nipples", name: "Hex Nipples" },
  { id: "barrel-swage-nipples", name: "Barrel & Swage Nipples" },
];

export const PIPE_NIPPLES = build(
  "pipe-nipples",
  ["Clean, full-form threads", "Certified raw material", "Special lengths, sizes and materials made to your drawing"],
  [
    {
      id: "hex-nipple",
      group: "hex-nipples",
      name: "Hex Nipple",
      fn: "Joins two female threaded ends of the same size",
      ends: `Male × Male (${THREADS})`,
      pressure: CLASS,
      standard: "Threads to ASME B1.20.1 (NPT)",
      description: "Male threads at both ends with a hexagon in the middle for the spanner.",
      overview: "The Hex Nipple joins two female threaded valves, fittings or ports of the same size. The hexagon in the middle takes a spanner, so the pipe threads are not marked while tightening.",
      apps: ["Valve & gauge connections", "Instrument hook-ups", "Skid piping"],
    },
    {
      id: "reducing-hex-nipple",
      group: "hex-nipples",
      name: "Reducing Hex Nipple",
      fn: "Joins two female threaded ends of different sizes",
      ends: `Male × smaller Male (${THREADS})`,
      pressure: CLASS,
      standard: "Threads to ASME B1.20.1 (NPT)",
      description: "Hex nipple with a smaller male thread at one end.",
      overview: "The Reducing Hex Nipple has a different male thread size at each end, so two female ports of different sizes can be joined with a single fitting.",
      apps: ["Gauge & transmitter connections", "Reducing line size at instruments", "Pump & equipment ports"],
    },
    {
      id: "barrel-nipple",
      group: "barrel-swage-nipples",
      name: "Barrel Nipple",
      fn: "Short length of pipe joining two female threaded ends",
      ends: `Threaded both ends / Threaded one end / Plain ends (${THREADS})`,
      pressure: SCHEDULE,
      standard: "Threads to ASME B1.20.1 (NPT)",
      description: "Pipe nipple cut from seamless pipe and threaded at the ends, in the length you need.",
      overview: "The Barrel Nipple, also called a pipe nipple, is a short length of pipe threaded at both ends. It is also supplied with one end threaded and the other plain for welding.",
      apps: ["Process piping", "Vent & drain points", "Pressure gauge assemblies"],
    },
    {
      id: "swage-nipple",
      group: "barrel-swage-nipples",
      name: "Swage Nipple",
      fn: "Reduces a pipe line from one size to a smaller size",
      size: '1/4" to 2"',
      ends: "Threaded / Plain / Bevelled, in any combination",
      pressure: SCHEDULE,
      standard: "MSS SP-95",
      description: "Concentric or eccentric reducer in pipe form for stepping a line down in size.",
      overview: "The Swage Nipple steps a pipe line down to a smaller size with a smooth taper. It is made concentric or eccentric, and each end can be threaded, plain or bevelled for welding.",
      apps: ["Reducing small-bore lines", "Pump suction & discharge", "Connecting welded to threaded piping"],
    },
  ]
);

export const PLUG_CAP_BUSH_GROUPS = [
  { id: "plugs-caps", name: "Plugs & Caps" },
  { id: "bushes", name: "Bushes" },
];

export const PLUGS_CAPS_BUSHES = build(
  "plugs-caps-bushes",
  ["Clean, full-form threads", "Certified raw material", "Special sizes and materials made to your drawing"],
  [
    {
      id: "hex-head-plug",
      group: "plugs-caps",
      name: "Hex Head Plug",
      fn: "Closes a female threaded end",
      ends: `Male (${THREADS})`,
      pressure: "For use with Class 3000 / Class 6000 fittings",
      standard: "ASME B16.11",
      description: "Solid male threaded plug with a hexagon head.",
      overview: "The Hex Head Plug closes a female threaded port, valve outlet or fitting. The hexagon head takes a standard spanner for easy fitting and removal.",
      apps: ["Vent & drain points", "Unused instrument ports", "Hydrostatic testing"],
    },
    {
      id: "pipe-cap",
      group: "plugs-caps",
      name: "Pipe Cap",
      fn: "Closes a male threaded pipe end",
      ends: `Female (${THREADS}) / Socket Weld`,
      pressure: CLASS,
      standard: "ASME B16.11",
      description: "Female threaded cap for closing the end of a pipe or nipple.",
      overview: "The Pipe Cap closes the end of a male threaded pipe or nipple. It is also supplied with a socket for welding.",
      apps: ["Pipe line ends", "Vent & drain nipples", "Future connection points"],
    },
    {
      id: "hex-reducing-bush",
      group: "bushes",
      name: "Hex Reducing Bush",
      fn: "Reduces a female threaded port to a smaller female thread",
      ends: `Male × smaller Female (${THREADS})`,
      pressure: "For use with Class 3000 / Class 6000 fittings",
      standard: "ASME B16.11",
      description: "Male thread outside and a smaller female thread inside, with a hexagon head.",
      overview: "The Hex Reducing Bush screws into a larger female port and gives a smaller female thread, which saves space where a reducer coupling and nipple would not fit.",
      apps: ["Gauge & transmitter connections", "Tank & vessel ports", "Reducing line size at instruments"],
    },
  ]
);

export const BRANCH_OUTLET_GROUPS = [{ id: "branch-outlets", name: "Branch Outlets" }];

export const BRANCH_OUTLETS = build(
  "branch-outlets",
  ["Base shaped to sit on the run pipe", "Reinforced body at the branch", "Special sizes and materials made to your drawing"],
  [
    {
      id: "weld-outlet",
      group: "branch-outlets",
      name: "Butt Weld Outlet",
      fn: "Butt welded branch from a run pipe",
      ends: "Butt Weld",
      pressure: SCHEDULE,
      standard: "MSS SP-97",
      description: "Branch outlet with a bevelled end for butt welding the branch pipe.",
      overview: "The Butt Weld Outlet is welded on to the run pipe and gives a bevelled end for a butt welded branch, without needing a tee or a reinforcing pad.",
      apps: ["Process piping branches", "Pipe headers", "High temperature lines"],
    },
    {
      id: "threaded-outlet",
      group: "branch-outlets",
      name: "Threaded Outlet",
      fn: "Threaded branch from a run pipe",
      ends: "Female NPT / BSP / BSPT",
      pressure: CLASS,
      standard: "MSS SP-97",
      description: "Branch outlet with a female thread for a screwed branch.",
      overview: "The Threaded Outlet is welded on to the run pipe and gives a female thread, so a gauge, valve or branch pipe can be screwed in.",
      apps: ["Pressure gauge take-offs", "Vent & drain points", "Instrument connections"],
    },
    {
      id: "socket-weld-outlet",
      group: "branch-outlets",
      name: "Socket Weld Outlet",
      fn: "Socket welded branch from a run pipe",
      ends: "Socket Weld",
      pressure: CLASS,
      standard: "MSS SP-97",
      description: "Branch outlet with a socket for a socket welded branch pipe.",
      overview: "The Socket Weld Outlet is welded on to the run pipe. The branch pipe fits into its socket and is fillet welded, which makes small-bore pipes easy to line up.",
      apps: ["Small-bore process branches", "Steam tracing & utility lines", "Pipe headers"],
    },
  ]
);
