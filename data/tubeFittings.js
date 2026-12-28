import { asset } from "@/lib/asset";

// WIN-LOK Tube Fittings – complete range.
// Edit text here to change what the family page, detail pages, mega-menu and enquiry form show.

const IMG = (id) => asset(`/images/products/tube-fittings/${id}.jpg`);

const SHARED = {
  materials: "SS 316 / 316L · SS 304 / 304L · Carbon Steel · Alloy 400 (Monel) · Alloy 625 (Inconel) · Hastelloy C-276 · Brass",
  tubeSizes: '1/16" to 1" OD (fractional) · 2 mm to 25 mm OD (metric)',
  pressure: "Up to 9,000 PSI – working pressure governed by tube OD, wall thickness and material",
  temperature: "-54 °C to +648 °C (SS 316; material dependent)",
  threads: "NPT (ASME B1.20.1) · BSPT (ISO 7/1) · BSPP (ISO 228) · Metric",
};

const FITTING_FEATURES = [
  "Two-ferrule design – the back ferrule drives the front ferrule to form a leak-tight, torque-free seal on the tube",
  "Gaugeable on initial installation for a correct pull-up every time",
  "Silver-plated nut threads on stainless steel fittings prevent galling",
  "Bar stock body, precision machined; 100% visually and dimensionally inspected",
  "Interchangeable with other leading double-ferrule tube fitting brands",
];

const BASE_APPS = ["Instrument impulse lines", "Analyzer & sampling systems", "Hydraulic & pneumatic tubing", "Gas distribution panels"];

export const TUBE_FITTING_GROUPS = [
  { id: "connectors", name: "Connectors" },
  { id: "unions", name: "Unions & Cross" },
  { id: "elbows", name: "Elbows" },
  { id: "tees", name: "Tees" },
  { id: "adaptors", name: "Adaptors & Plain Connector" },
  { id: "caps-plugs-nuts", name: "Caps, Plugs & Nuts" },
  { id: "ferrules", name: "Ferrules" },
];

// group, name, function, ends, description, overview, extra features, extra applications, threaded?
const RAW = [
  // ---------------- Connectors ----------------
  {
    id: "male-connector",
    group: "connectors",
    name: "Male Connector",
    threaded: true,
    fn: "Tube to female pipe port",
    ends: "Tube OD × Male NPT / BSPT / BSPP",
    description: "Connects instrumentation tube to a female NPT / BSP port – the most widely used tube-to-pipe transition.",
    overview:
      "The WIN-LOK Male Connector joins a tube end to a tapered or parallel female pipe-thread port on instruments, valves, manifolds and equipment. One-piece bar stock body supplied with nut and double ferrule pre-assembled, finger-tight and ready to install.",
    features: ["Tapered (NPT / BSPT) or parallel (BSPP) male threads available", "Supplied with nut and ferrules pre-assembled"],
    apps: ["Transmitter & gauge process ports", "Valve and manifold connections"],
  },
  {
    id: "female-connector",
    group: "connectors",
    name: "Female Connector",
    threaded: true,
    fn: "Tube to male pipe thread",
    ends: "Tube OD × Female NPT / BSPT / BSPP",
    description: "Connects tube to a male pipe thread such as a gauge stem, nipple or valve outlet.",
    overview:
      "The Female Connector provides a female NPT / BSP port on one end and a WIN-LOK tube end on the other, so tubing connects directly to male-threaded instruments, nipples and valve outlets without an extra adaptor.",
    features: ["Deep, full-form female thread for a secure seal", "Hex body for positive wrench grip during make-up"],
    apps: ["Pressure gauge stems", "Pipe nipples & threaded outlets"],
  },
  {
    id: "bulkhead-male-connector",
    group: "connectors",
    name: "Bulkhead Male Connector",
    threaded: true,
    fn: "Panel pass-through, tube to female pipe port",
    ends: "Tube OD × Male NPT / BSPT / BSPP · with bulkhead lock nut",
    description: "Passes a tube line through a panel or enclosure wall and terminates in a male pipe thread.",
    overview:
      "A long-body male connector with a bulkhead lock nut that clamps the fitting through a panel, bulkhead or enclosure wall. Tube connects on the outside while a male NPT / BSP thread is presented on the other side of the panel.",
    features: ["Bulkhead lock nut secures the fitting firmly through the panel", "Specify panel thickness when ordering"],
    apps: ["Instrument & analyzer panels", "Control cabinets & enclosures", "Skid-mounted packages"],
  },
  {
    id: "bulkhead-female-connector",
    group: "connectors",
    name: "Bulkhead Female Connector",
    threaded: true,
    fn: "Panel pass-through, tube to male pipe thread",
    ends: "Tube OD × Female NPT / BSPT / BSPP · with bulkhead lock nut",
    description: "Panel-mounted connector with a female pipe port on the far side of the bulkhead.",
    overview:
      "The Bulkhead Female Connector mounts through a panel with its lock nut and presents a female NPT / BSP port on the other side – ideal where a gauge, nipple or male-threaded instrument must be fitted directly to the panel.",
    features: ["Bulkhead lock nut secures the fitting firmly through the panel", "Specify panel thickness when ordering"],
    apps: ["Panel-mounted gauges & switches", "Control cabinets & enclosures", "Analyzer shelters"],
  },

  // ---------------- Unions & Cross ----------------
  {
    id: "equal-union",
    group: "unions",
    name: "Equal Union",
    fn: "Tube to tube, same size",
    ends: "Tube OD × Tube OD (equal)",
    description: "Joins two tube ends of the same size in a straight line – without welding or threading.",
    overview:
      "The Equal Union connects two lengths of the same OD tube end-to-end. Both ends are complete WIN-LOK tube connections, allowing tubing to be joined, repaired or extended quickly in the field.",
    features: ["Ideal for joining standard tube lengths and for field repairs", "Can be disassembled and remade many times"],
    apps: ["Joining standard tube lengths", "Field repairs & modifications", "Long impulse line runs"],
  },
  {
    id: "unequal-union",
    group: "unions",
    name: "Unequal Union",
    fn: "Tube to tube, different sizes (reducing)",
    ends: "Tube OD × Tube OD (reducing)",
    description: "Reducing union that joins two tubes of different outside diameters in a straight line.",
    overview:
      "The Unequal (Reducing) Union steps between two tube sizes in a single fitting, each end being a full WIN-LOK tube connection. Fractional-to-fractional, metric-to-metric and fractional-to-metric combinations are available.",
    features: ["Steps between tube sizes in one compact fitting", "Fractional-to-metric combinations available"],
    apps: ["Reducing tube size at instruments", "Connecting metric & fractional systems", "Sample conditioning systems"],
  },
  {
    id: "bulkhead-union",
    group: "unions",
    name: "Bulkhead Union",
    fn: "Panel pass-through, tube to tube",
    ends: "Tube OD × Tube OD · with bulkhead lock nut",
    description: "Joins two tubes through a panel wall, secured with a bulkhead lock nut.",
    overview:
      "The Bulkhead Union carries a tube line through a panel, enclosure or bulkhead with a WIN-LOK tube connection on each side. The long threaded body and lock nut clamp the fitting securely to the panel.",
    features: ["Lock nut clamps the fitting to the panel for a vibration-resistant mount", "Specify panel thickness when ordering"],
    apps: ["Instrument & analyzer panels", "Enclosure and cabinet pass-throughs", "Skid-mounted packages"],
  },
  {
    id: "equal-union-cross",
    group: "unions",
    name: "Equal Union Cross",
    fn: "Four-way tube junction",
    ends: "Tube OD × 4 (equal)",
    description: "Four-way tube connection with all four ends the same size in a compact forged body.",
    overview:
      "The Equal Union Cross connects four tube lines at 90° to one another, all of the same OD. The forged body gives maximum strength at the junction while every end remains a gaugeable WIN-LOK connection.",
    features: ["Forged body for maximum strength at the junction", "All four ends gaugeable"],
    apps: ["Manifolding multiple lines", "Gauge, transmitter & vent take-offs", "Distribution headers"],
  },

  // ---------------- Elbows ----------------
  {
    id: "male-elbow",
    group: "elbows",
    name: "Male Elbow",
    threaded: true,
    fn: "Tube to female pipe port at 90°",
    ends: "Tube OD × Male NPT / BSPT / BSPP · 90°",
    description: "90° change of direction from a tube line into a female pipe port.",
    overview:
      "The Male Elbow connects tube to a female NPT / BSP port while turning the line through 90°, saving space wherever tubing must leave an instrument or valve at a right angle.",
    features: ["Forged 90° body", "Removes the need for tight tube bends in confined spaces"],
    apps: ["Transmitters in confined enclosures", "Gauge & switch connections", "Pneumatic actuators"],
  },
  {
    id: "female-elbow",
    group: "elbows",
    name: "Female Elbow",
    threaded: true,
    fn: "Tube to male pipe thread at 90°",
    ends: "Tube OD × Female NPT / BSPT / BSPP · 90°",
    description: "90° elbow with a female pipe thread for male-threaded gauges, nipples and instruments.",
    overview:
      "The Female Elbow turns a tube line through 90° and terminates in a female NPT / BSP port, allowing male-stem gauges, nipples and instruments to be connected around corners and in tight panels.",
    features: ["Forged 90° body", "Full-form female thread for a secure seal"],
    apps: ["Male-stem pressure gauges", "Compact instrument hook-ups", "Panel internals"],
  },
  {
    id: "union-elbow",
    group: "elbows",
    name: "Union Elbow",
    fn: "Tube to tube at 90°",
    ends: "Tube OD × Tube OD · 90°",
    description: "90° tube-to-tube elbow for tight-radius routing without bending the tube.",
    overview:
      "The Union Elbow joins two tube ends at 90° with a WIN-LOK connection on each leg – the neat alternative to a hand-bent tube where space is limited or where a precise right angle is required.",
    features: ["Forged 90° body", "Eliminates bend-radius problems in confined routing"],
    apps: ["Tight-radius tube routing", "Panel and cabinet internals", "Compact sampling systems"],
  },
  {
    id: "bulkhead-union-elbow",
    group: "elbows",
    name: "Bulkhead Union Elbow",
    fn: "Panel pass-through, tube to tube at 90°",
    ends: "Tube OD × Tube OD · 90° · with bulkhead lock nut",
    description: "90° tube-to-tube elbow mounted through a panel with a bulkhead lock nut.",
    overview:
      "The Bulkhead Union Elbow passes one leg through a panel – secured by its lock nut – and turns the line through 90° on the other side, combining a pass-through and a change of direction in one fitting.",
    features: ["Pass-through and 90° turn in a single fitting", "Specify panel thickness when ordering"],
    apps: ["Instrument & analyzer panels", "Enclosure pass-throughs", "Skid-mounted packages"],
  },

  // ---------------- Tees ----------------
  {
    id: "equal-tee",
    group: "tees",
    name: "Equal Tee",
    fn: "Three-way tube junction",
    ends: "Tube OD × Tube OD × Tube OD (equal)",
    description: "Three-way tube connection with all ends the same size.",
    overview:
      "The Equal Union Tee branches a tube line at 90° with three identical WIN-LOK connections – the standard way to take a gauge, transmitter or vent off a running line.",
    features: ["Forged tee body", "All three ends gaugeable"],
    apps: ["Branching a line to a gauge or transmitter", "Vent & drain take-offs", "Calibration tees"],
  },
  {
    id: "unequal-tee",
    group: "tees",
    name: "Unequal Tee",
    fn: "Three-way tube junction, reducing",
    ends: "Tube OD × Tube OD × Tube OD (reducing)",
    description: "Reducing tee – run ends in one tube size with a smaller or larger branch.",
    overview:
      "The Unequal (Reducing) Tee lets a branch of a different tube size be taken from a running line in one fitting, avoiding a separate reducing union at the branch.",
    features: ["Reducing branch in one fitting", "Fractional and metric combinations available"],
    apps: ["Small-bore take-offs from larger lines", "Sample splitting", "Pneumatic distribution"],
  },
  {
    id: "male-branch-tee",
    group: "tees",
    name: "Male Branch Tee",
    threaded: true,
    fn: "Tube run with male pipe thread on the branch",
    ends: "Tube OD × Tube OD × Male NPT / BSPT / BSPP (branch)",
    description: "Tee with tube on both run ends and a male pipe thread on the branch.",
    overview:
      "The Male Branch Tee mounts a female-ported instrument, switch or gauge directly on a running tube line – the male thread on the branch screws straight into the instrument port.",
    features: ["Forged tee body", "Mount instruments directly on the tube run"],
    apps: ["Gauges & transmitters on a tube run", "Pressure switches", "Sampling points"],
  },
  {
    id: "female-branch-tee",
    group: "tees",
    name: "Female Branch Tee",
    threaded: true,
    fn: "Tube run with female pipe thread on the branch",
    ends: "Tube OD × Tube OD × Female NPT / BSPT / BSPP (branch)",
    description: "Tee with tube on both run ends and a female pipe port on the branch.",
    overview:
      "The Female Branch Tee provides a female NPT / BSP port on the branch of a tube run, so male-stem gauges, nipples and accessories can be fitted directly without an extra adaptor.",
    features: ["Forged tee body", "Full-form female thread for a secure seal"],
    apps: ["Male-stem gauges on a tube run", "Vent & drain valves", "Test points"],
  },
  {
    id: "male-run-tee",
    group: "tees",
    name: "Male Run Tee",
    threaded: true,
    fn: "Male pipe thread on one run end, tube on the other run end and branch",
    ends: "Tube OD × Male NPT / BSPT / BSPP (run) × Tube OD (branch)",
    description: "Tee with a male pipe thread on one run end; tube connections on the other run end and the branch.",
    overview:
      "The Male Run Tee screws into a female instrument or valve port and provides a straight-through tube connection plus a 90° tube branch – useful for a vent, drain or test point right at the port.",
    features: ["Forged tee body", "Vent / test branch directly at the instrument port"],
    apps: ["Instrument ports needing a vent or test branch", "Gauge isolation hook-ups", "Calibration points"],
  },
  {
    id: "female-run-tee",
    group: "tees",
    name: "Female Run Tee",
    threaded: true,
    fn: "Female pipe thread on one run end, tube on the other run end and branch",
    ends: "Tube OD × Female NPT / BSPT / BSPP (run) × Tube OD (branch)",
    description: "Tee with a female pipe port on one run end; tube connections on the other run end and the branch.",
    overview:
      "The Female Run Tee accepts a male-threaded gauge, nipple or instrument on one run end while continuing the tube line and providing a 90° tube branch.",
    features: ["Forged tee body", "Full-form female thread for a secure seal"],
    apps: ["Male-stem gauges with a continuing line", "Vent & drain take-offs", "Test points"],
  },

  // ---------------- Adaptors & Plain Connector ----------------
  {
    id: "male-adaptor",
    group: "adaptors",
    name: "Male Adaptor",
    threaded: true,
    fn: "Tube fitting end to male pipe thread",
    ends: "Tube Stub OD × Male NPT / BSPT / BSPP",
    description: "Tube stub on one end for insertion into any WIN-LOK fitting; male pipe thread on the other.",
    overview:
      "The Male Adaptor has a precision-machined tube stub that inserts into any WIN-LOK tube fitting of the same size, and a male NPT / BSP thread on the other end – converting a tube fitting end into a male pipe thread.",
    features: ["Precision-ground tube stub for a reliable ferrule grip", "Converts unions, tees and crosses to threaded ports"],
    apps: ["Adapting tube fittings to threaded ports", "Gauge & switch mounting", "Hose & accessory connections"],
  },
  {
    id: "female-adaptor",
    group: "adaptors",
    name: "Female Adaptor",
    threaded: true,
    fn: "Tube fitting end to female pipe thread",
    ends: "Tube Stub OD × Female NPT / BSPT / BSPP",
    description: "Tube stub for insertion into a WIN-LOK fitting with a female pipe port on the other end.",
    overview:
      "The Female Adaptor inserts into any WIN-LOK tube fitting of the same size and presents a female NPT / BSP port, so male-threaded gauges, nipples and instruments can be fitted to a tube fitting end.",
    features: ["Precision-ground tube stub for a reliable ferrule grip", "Full-form female thread for a secure seal"],
    apps: ["Male-stem gauges on tube fittings", "Nipple & accessory connections", "Test points"],
  },
  {
    id: "tube-adaptor",
    group: "adaptors",
    name: "Tube Adaptor",
    fn: "Tube to tube fitting of another size",
    ends: "Tube OD × Tube Stub OD",
    description: "Reducing adaptor – WIN-LOK tube end on one side, a different-size tube stub on the other.",
    overview:
      "The Tube Adaptor connects a tube of one size into a WIN-LOK fitting of another size: a full tube connection on one end and a precision tube stub on the other. A compact alternative to a reducing union.",
    features: ["Compact alternative to a reducing union", "Fractional-to-metric adaption available"],
    apps: ["Reducing at tees, crosses and valves", "Connecting metric & fractional systems", "Sample conditioning systems"],
  },
  {
    id: "plain-connector",
    group: "adaptors",
    name: "Plain Connector",
    fn: "Tube to welded pipe or tube",
    ends: "Tube OD × Socket Weld (plain) end",
    description: "WIN-LOK tube end with a plain socket weld end for permanent welding to pipe or tube.",
    overview:
      "The Plain (Socket Weld) Connector provides a tube connection on one end and a plain socket on the other for welding to pipe or tube – the right choice where the process side must be a permanent welded joint.",
    features: ["Socket weld end for a permanent connection to pipe or tube", "Specify pipe / tube OD for the socket when ordering"],
    apps: ["Welded take-offs from process pipe", "Root valve connections", "High-vibration services"],
  },

  // ---------------- Caps, Plugs & Nuts ----------------
  {
    id: "tube-cap",
    group: "caps-plugs-nuts",
    name: "Tube Cap",
    fn: "Seal the end of a tube",
    ends: "Tube OD (closed cap)",
    description: "Caps and seals the open end of a tube line – for spare lines and pressure testing.",
    overview:
      "The Tube Cap seals the open end of a tube with a WIN-LOK connection – a nut with integral closed end plus double ferrule – for blanking spare or future lines and for pressure and leak testing.",
    features: ["Rated to the full working pressure of the tube", "Reusable – remove and remake as the system changes"],
    apps: ["Blanking spare or future lines", "Pressure & leak testing", "Isolating sections during maintenance"],
  },
  {
    id: "tube-plug",
    group: "caps-plugs-nuts",
    name: "Tube Plug",
    fn: "Seal a tube fitting port",
    ends: "Fits WIN-LOK tube fitting port of the same OD",
    description: "Solid plug that seals an unused WIN-LOK fitting port using the fitting's own nut and ferrules.",
    overview:
      "The Tube Plug is a solid, precision-machined plug that replaces the tube in any WIN-LOK fitting port, sealing the port with the fitting's standard nut and ferrules – ideal for blanking spare tee and cross ports.",
    features: ["Seals with the fitting's own nut and ferrules", "Precision-machined shank for a reliable seal"],
    apps: ["Blanking unused tee & cross ports", "Test & calibration points", "Temporary isolation"],
  },
  {
    id: "nut",
    group: "caps-plugs-nuts",
    name: "Nut",
    fn: "Spare / replacement component",
    ends: "Fits tube OD",
    description: "Replacement compression nut for WIN-LOK double ferrule tube fittings.",
    overview:
      "Replacement nuts machined from bar stock with silver-plated threads (stainless steel) to prevent galling. Available in every fractional and metric WIN-LOK size, individually or in bulk packs.",
    component: true,
    features: ["Silver-plated threads on stainless steel nuts prevent galling", "Bar stock, precision machined", "Available individually or in bulk packs for assembly lines"],
    apps: ["Fitting assembly & re-make", "Maintenance spares", "OEM assembly kits"],
  },

  // ---------------- Ferrules ----------------
  {
    id: "single-ferrule",
    group: "ferrules",
    name: "Single Ferrule",
    fn: "Sealing component for single-ferrule fittings",
    ends: "Fits tube OD",
    description: "Precision single ferrule for single-ferrule style compression tube fittings.",
    overview:
      "Precision-machined single ferrules for single-ferrule compression fittings. The tapered profile bites and seals on the tube in one piece, giving a simple, economical connection for general and pneumatic service.",
    component: true,
    features: ["Controlled hardness for a consistent grip without over-biting the tube", "Available in SS 316, brass and alloys", "Supplied individually or in bulk packs"],
    apps: ["Single ferrule fitting assembly", "Maintenance spares", "Pneumatic & general service lines"],
  },
  {
    id: "double-ferrule",
    group: "ferrules",
    name: "Double Ferrule",
    fn: "Sealing component for WIN-LOK double-ferrule fittings",
    ends: "Fits tube OD (front + back ferrule set)",
    description: "Matched front and back ferrule set for WIN-LOK double ferrule tube fittings.",
    overview:
      "Matched front and back ferrule sets for WIN-LOK fittings. The hardened back ferrule hinges and drives the front ferrule to create a leak-tight seal and a strong tube grip that resists pressure, vibration and thermal cycling.",
    component: true,
    features: ["Hardened back ferrule for a strong tube grip (stainless steel)", "Supplied as matched front + back sets", "Interchangeable with leading double-ferrule brands"],
    apps: ["Fitting assembly & re-make", "Maintenance spares", "High pressure & vibration services"],
  },
];

const specsFor = (v) => {
  const rows = [
    ["Type", v.name],
    ["Function", v.fn],
    ["End Connections", v.ends],
    ["Tube Size", SHARED.tubeSizes],
  ];
  if (v.threaded) rows.push(["Thread Options", SHARED.threads]);
  rows.push(["M.O.C", SHARED.materials]);
  if (v.component) rows.push(["Pressure Rating", "As per the assembled WIN-LOK fitting"]);
  else rows.push(["Pressure Rating", SHARED.pressure]);
  rows.push(["Temperature Range", SHARED.temperature]);
  return rows;
};

export const TUBE_FITTINGS = RAW.map((v) => ({
  id: v.id,
  name: v.name,
  group: v.group,
  image: IMG(v.id),
  description: v.description,
  overview: v.overview,
  specs: specsFor(v),
  features: v.component ? v.features : [...v.features, ...FITTING_FEATURES],
  applications: [...v.apps, ...BASE_APPS].slice(0, 6),
}));
