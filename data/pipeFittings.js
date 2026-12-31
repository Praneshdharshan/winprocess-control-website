import { asset } from "@/lib/asset";

// WIN-FIT Couplings and Elbows, Tees & Cross – edit text here to change these ranges on the site.

const IMG = (id) => asset(`/images/products/pipe-fittings/${id}.jpg`);

const SPECS = {
  moc: "Stainless Steel / Carbon Steel / Alloy Steel / Nickel Alloy",
  size: '1/8" to 2"',
  ends: "NPT / BSP / BSPT / UNF / Metric",
  pressure: "Up to 10000 PSI",
};

const CLASS = "Class 3000 / Class 6000";

export const COUPLING_GROUPS = [
  { id: "threaded-couplings", name: "Threaded Couplings" },
  { id: "socket-weld-couplings", name: "Socket Weld Couplings" },
  { id: "3-pc-couplings", name: "3 Pc Couplings (Unions)" },
];

export const ELBOW_TEE_CROSS_GROUPS = [
  { id: "elbows", name: "Elbows" },
  { id: "tees-cross", name: "Tees & Cross" },
];

const RAW = [
  {
    id: "half-coupling",
    group: "threaded-couplings",
    name: "Half Coupling",
    fn: "Threaded branch connection welded to a pipe or vessel",
    description: "Threaded at one end, with a plain end for welding to a pipe or vessel wall.",
    overview: "The Half Coupling is threaded at one end only. The plain end is welded to a pipe, header or vessel to give a threaded take-off for a gauge, valve or drain.",
    apps: ["Vessel & header take-offs", "Gauge connections", "Vent & drain points"],
  },
  {
    id: "full-coupling",
    group: "threaded-couplings",
    name: "Full Coupling",
    fn: "Joins two male threaded pipes of the same size",
    description: "Female threads at both ends to join two pipes of the same size in a straight line.",
    overview: "The Full Coupling has female threads at both ends and joins two male threaded pipes or nipples of the same size in a straight line.",
    apps: ["Joining pipe lengths", "Instrument hook-ups", "Utility lines"],
  },
  {
    id: "reducer-coupling",
    group: "threaded-couplings",
    name: "Reducer Coupling",
    fn: "Joins two male threaded pipes of different sizes",
    description: "Female threads of two different sizes to step a line up or down.",
    overview: "The Reducer Coupling has a different female thread size at each end, so a line can change size in a single fitting.",
    apps: ["Reducing line size at instruments", "Pump & equipment connections", "Utility lines"],
  },
  {
    id: "elbow",
    group: "elbows",
    name: "90° Elbow",
    fn: "90° change of direction",
    description: "Female threaded 90° elbow for turning a pipe line at a right angle.",
    overview: "The 90° Elbow turns a threaded pipe line through 90°, with female threads at both ends.",
    apps: ["Process piping", "Instrument hook-ups", "Skid piping"],
  },
  {
    id: "elbow-45",
    group: "elbows",
    name: "45° Elbow",
    fn: "45° change of direction",
    pressure: CLASS,
    description: "Female threaded 45° elbow for a gentle change of direction.",
    overview: "The 45° Elbow turns a threaded pipe line through 45°, with female threads at both ends. Two of them can be used to offset a line.",
    apps: ["Process piping", "Line offsets", "Skid piping"],
  },
  {
    id: "street-elbow",
    group: "elbows",
    name: "Street Elbow",
    fn: "90° change of direction, male × female",
    ends: "Male × Female (NPT / BSP / BSPT)",
    pressure: CLASS,
    description: "90° elbow with one female and one male thread, so no nipple is needed.",
    overview: "The Street Elbow has a female thread at one end and a male thread at the other. It screws straight into a valve or fitting, which saves a nipple and a joint.",
    apps: ["Tight spaces", "Gauge connections", "Valve outlets"],
  },
  {
    id: "equal-tee",
    group: "tees-cross",
    name: "Equal Tee",
    fn: "Three-way junction, all ends the same size",
    description: "Three female threaded ends of the same size for a branch at 90°.",
    overview: "The Equal Tee takes a 90° branch off a threaded pipe line, with all three female threaded ends the same size.",
    apps: ["Branch connections", "Gauge & vent take-offs", "Utility headers"],
  },
  {
    id: "unequal-tee",
    group: "tees-cross",
    name: "Unequal Tee",
    fn: "Three-way junction with a reduced branch",
    description: "Tee with a smaller branch than the run, for reduced take-offs.",
    overview: "The Unequal Tee has two run ends of the same size and a smaller female threaded branch, avoiding a separate reducer at the take-off.",
    apps: ["Small take-offs from larger lines", "Gauge connections", "Utility headers"],
  },
  {
    id: "cross",
    group: "tees-cross",
    name: "Cross",
    fn: "Four-way junction",
    description: "Four female threaded ends at 90° for joining four lines at one point.",
    overview: "The Cross joins four threaded pipe lines at 90° to one another in a single compact fitting.",
    apps: ["Distribution headers", "Manifolding lines", "Test rigs"],
  },
  {
    id: "union-3-pc",
    group: "3-pc-couplings",
    name: "3 Pc Coupling (Union)",
    fn: "Dismantling joint between two threaded pipes",
    description: "Three-piece union that lets a line be opened without turning the pipes.",
    overview: "The 3 Pc Coupling, also called a 3-piece union, has two female threaded ends held together by a union nut. Loosening the nut opens the line for maintenance without turning the connected pipes.",
    apps: ["Maintenance break points", "Pump & valve connections", "Skid piping"],
  },
  {
    id: "hex-coupling",
    group: "threaded-couplings",
    name: "Hex Coupling",
    fn: "Joins two male threaded ends, with a hexagon body for the spanner",
    pressure: CLASS,
    description: "Female threads at both ends in a hexagon body, for easy tightening.",
    overview: "The Hex Coupling joins two male threaded ends like a full coupling, but is machined from hexagon bar so it can be held and tightened with a normal spanner.",
    apps: ["Instrument hook-ups", "Gauge connections", "Panel & skid piping"],
  },
  {
    id: "socket-weld-full-coupling",
    group: "socket-weld-couplings",
    name: "Socket Weld Full Coupling",
    menuName: "SW Full Coupling", // short name for the drop-down menu
    fn: "Joins two plain end pipes of the same size by welding",
    ends: "Socket Weld × Socket Weld",
    pressure: CLASS,
    description: "Socket at both ends to join two pipes of the same size by fillet welding.",
    overview: "The Socket Weld Full Coupling has a socket at each end. The pipes fit into the sockets and are fillet welded, giving a permanent joint without threads.",
    apps: ["Small-bore process piping", "Steam & condensate lines", "Hydraulic lines"],
  },
  {
    id: "socket-weld-half-coupling",
    group: "socket-weld-couplings",
    name: "Socket Weld Half Coupling",
    menuName: "SW Half Coupling", // short name for the drop-down menu
    fn: "Socket weld branch connection welded to a pipe or vessel",
    ends: "Socket Weld × Plain (for welding)",
    pressure: CLASS,
    description: "Socket at one end, with a plain end for welding to a pipe or vessel wall.",
    overview: "The Socket Weld Half Coupling is welded to a pipe, header or vessel at its plain end and takes the branch pipe in its socket.",
    apps: ["Vessel & header take-offs", "Vent & drain points", "Small-bore branches"],
  },
  {
    id: "socket-weld-reducer-coupling",
    group: "socket-weld-couplings",
    name: "Socket Weld Reducer Coupling",
    menuName: "SW Reducer Coupling", // short name for the drop-down menu
    fn: "Joins two plain end pipes of different sizes by welding",
    ends: "Socket Weld × smaller Socket Weld",
    pressure: CLASS,
    description: "Sockets of two different sizes to step a welded line up or down.",
    overview: "The Socket Weld Reducer Coupling has a different socket size at each end, so a welded line can change size in a single fitting.",
    apps: ["Reducing small-bore lines", "Pump & equipment connections", "Utility lines"],
  },
  {
    id: "union-3-pc-socket-weld",
    group: "3-pc-couplings",
    name: "3 Pc Coupling (Union) – Socket Weld",
    menuName: "SW 3 Pc Coupling", // short name for the drop-down menu
    fn: "Dismantling joint between two welded pipes",
    ends: "Socket Weld × Socket Weld",
    pressure: CLASS,
    description: "Three-piece union with socket weld ends, for opening a welded line without cutting it.",
    overview: "This 3 Pc Coupling has a socket at each end for fillet welding to the pipes. Loosening the union nut opens the line for maintenance without cutting the pipe.",
    apps: ["Maintenance break points", "Pump & valve connections", "Skid piping"],
  },
];

const ITEMS = RAW.map((v) => ({
  id: v.id,
  name: v.name,
  menuName: v.menuName,
  group: v.group,
  image: IMG(v.id),
  description: v.description,
  overview: v.overview,
  specs: [
    ["Type", v.name],
    ["Function", v.fn],
    ["Size", SPECS.size],
    ["End Connections", v.ends || SPECS.ends],
    ["M.O.C", SPECS.moc],
    ["Pressure Rating", v.pressure || SPECS.pressure],
  ],
  features: ["Machined from certified bar stock or forgings", v.ends?.startsWith("Socket") ? "Full depth sockets for a sound fillet weld" : "NPT, BSP, BSPT, UNF and metric threads", "Special sizes and materials made to your drawing"],
  applications: v.apps,
}));

const inGroups = (groups) => ITEMS.filter((v) => groups.some((g) => g.id === v.group));

export const COUPLINGS = inGroups(COUPLING_GROUPS);
export const ELBOWS_TEES_CROSS = inGroups(ELBOW_TEE_CROSS_GROUPS);
