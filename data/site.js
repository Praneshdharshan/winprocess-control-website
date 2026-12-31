import { TUBE_FITTINGS, TUBE_FITTING_GROUPS } from "./tubeFittings";
import { COUPLINGS, COUPLING_GROUPS, ELBOWS_TEES_CROSS, ELBOW_TEE_CROSS_GROUPS } from "./pipeFittings";
import { BRANCH_OUTLETS, BRANCH_OUTLET_GROUPS, PIPE_NIPPLES, PIPE_NIPPLE_GROUPS, PLUGS_CAPS_BUSHES, PLUG_CAP_BUSH_GROUPS } from "./pipeFittingsMore";
import { BUTTWELD_FITTINGS, BUTTWELD_GROUPS, FLANGES, FLANGE_GROUPS } from "./flangesButtweld";
import { HIGH_PRESSURE_FITTINGS, HIGH_PRESSURE_FITTING_GROUPS } from "./highPressureFittings";
import { asset } from "@/lib/asset";

// The address used in search results, link previews and the sitemap.
// Once www.winprocess.in is connected in Vercel, set NEXT_PUBLIC_SITE_URL=https://www.winprocess.in there.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://winprocess-control-website.vercel.app";

export const COMPANY = {
  name: "Win Process Control Engineering",
  shortName: "Win Process",
  tagline: "Mfg. Instrumentation Valves, Fittings and Engg. Components",
  established: "2018",
  founder: { name: "Mr. G. Manikandan", role: "Proprietor · Business Head – Technical" },
  phones: [
    { label: "+91 90032 20422", raw: "919003220422" },
    { label: "+91 90032 43440", raw: "919003243440" },
  ],
  emails: ["info@winprocess.in", "winprocess2018@gmail.com"],
  website: "www.winprocess.in",
  addresses: {
    registered: {
      title: "Registered Office",
      lines: ["E-15, 2nd Floor, Agni Estate Foundations", "Pambai Salai, ICF Colony, Athipet", "Chennai – 600 058, Tamil Nadu, India"],
      mapQuery: "Agni Estate Foundations, Pambai Salai, ICF Colony, Athipet, Chennai 600058",
    },
    works: {
      title: "Works",
      lines: ["No. 14/41, Kavarai Street, Athipet", "Ambattur", "Chennai – 600 058, Tamil Nadu, India"],
      mapQuery: "14/41 Kavarai Street, Athipet, Ambattur, Chennai 600058",
    },
  },
  whatsappText: "Hello Win Process Control Engineering, I have an enquiry for instrumentation valves / fittings.",
  profile:
    "Win Process Control Engineering was established in the year 2018 by our founder Mr. G. Manikandan, Proprietor. Win Process specialises in the design, development, production and marketing of high quality instrumentation valves and fittings in a wide variety of materials for high pressure, temperature and vacuum applications. An accent on quality combined with ongoing research and development has given the company an international reputation for excellence.",
};

export const BRANDS = [
  { id: "win-val", name: "WIN-VAL", title: "Instrumentation Valves", text: "Manifold, ball, needle, toggle, globe, gate, relief and non-return valves in bar stock and forged construction." },
  { id: "win-lok", name: "WIN-LOK", title: "Tube & High Pressure Fittings", text: "Double ferrule tube fittings, and high pressure fittings up to 60000 PSI." },
  { id: "win-fit", name: "WIN-FIT", title: "Pipe Fittings & Engineering Products", text: "Threaded and socket weld pipe fittings, nipples, plugs, caps, bushes, branch outlets, flanges, buttweld fittings, condensate pots, air headers, syphons, thermowells, cover fasteners, acrylic screen wipers, valve fittings and quick release couplings." },
];

export const INDUSTRIES = ["Petrochemical", "Semiconductor", "Energy", "Food", "Biotechnology", "Pharmaceutical", "Defence", "Pulp & Paper", "Mining"];

export const MATERIALS = ["Stainless Steel", "Carbon Steel", "Alloy Steel", "Nickel Alloy", "Brass", "Bronze"];

export const IMAGES = {
  hero: asset("/images/hero-refinery.jpg"),
  workshop: asset("/images/workshop.jpg"),
  logo: asset("/images/brand/logo.png"),
  logoMark: asset("/images/brand/logo-mark.png"),
  brochure: asset("/Win-Process-Control-Engineering-Brochure.pdf"),
};

export const CATEGORIES = ["All", "Valves", "Tube & High Pressure Fittings", "Pipe Fittings", "Instrumentation & Engineering Products"];

const SS_CS_AS_NI = ["Stainless Steel", "Carbon Steel", "Alloy Steel", "Nickel Alloy"];

export const PRODUCTS = [
  {
    id: "manifold-valves",
    name: "Manifold Valves",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/manifold-valves.jpg"),
    description: "2-way, 3-way and 5-way instrumentation manifolds for pressure and differential pressure transmitter hook-ups.",
    overview:
      "Our manifold valves combine block, equalise and vent functions in a single compact body, reducing leak paths and installation time for pressure and DP transmitters. Available in direct and remote mounting styles across a wide range of materials.",
    specs: [
      ["Type", "2 Way / 3 Way / 5 Way"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/4" to 1/2"'],
      ["End Connections", "NPT / BSP / BSPT / SW / Metric"],
      ["Pressure Rating", "3000 / 6000 / 9000 PSI"],
    ],
    applications: ["Pressure & DP transmitters", "Flow orifice metering", "Level measurement", "Gauge isolation"],
  },
  {
    id: "ball-valves",
    name: "Ball Valves",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/ball-valves.jpg"),
    description: "Bar stock and investment cast ball valves in 2-piece and 3-piece designs for quarter-turn shut-off.",
    overview:
      "Quarter-turn ball valves offering bubble-tight shut-off for gas and liquid service. Bar stock and IC body options in 2PC / 3PC designs, with lever handles and a wide choice of end connections including tube OD.",
    specs: [
      ["Type", "Bar Stock & IC, 2PC / 3PC Design"],
      ["M.O.C", "Stainless Steel / Carbon Steel / Alloy Steel / Brass"],
      ["Size", '1/4" to 2"'],
      ["End Connections", "NPT / BSP / BSPT / Tube OD / SW"],
      ["Pressure Rating", "1000 PSI to 10000 PSI"],
    ],
    applications: ["Instrument isolation", "Sampling systems", "Utility lines", "Skid-mounted systems"],
  },
  {
    id: "needle-valves",
    name: "Needle Valves",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/needle-valves.jpg"),
    description: "Bar stock needle valves for fine flow regulation and positive shut-off in high pressure instrument lines.",
    overview:
      "Precision bar stock needle valves for throttling and shut-off duty on instrumentation, sampling and gauge lines. Straight and angle patterns, available in imperial and metric tube OD sizes with multiple thread standards.",
    specs: [
      ["Type", "Bar Stock"],
      ["M.O.C", "Stainless Steel / Carbon Steel / Alloy Steel / Brass / Nickel Alloy"],
      ["Size (Tube OD)", '1/8" to 1" & 4 mm to 25 mm'],
      ["Size (Threaded & Socket Weld)", '1/8" to 2" NB'],
      ["End Connections", "NPT / BSP / BSPT / SW / Tube OD / UNF / Metric"],
      ["Pressure Rating", "1000 PSI to 20000 PSI"],
    ],
    applications: ["Gauge & transmitter isolation", "Flow regulation", "Sampling & drain lines", "Hydraulic test rigs"],
  },
  {
    id: "globe-valve",
    name: "Globe Valve",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/globe-valve.jpg"),
    description: "Forged body globe valves with screwed bonnet and OS&Y bonnet for regulating and isolation duty.",
    overview:
      "Forged body globe valves in screwed bonnet and outside-screw-and-yoke (OS&Y) bonnet constructions. Offered with threaded ends across pressure classes from #800 to #4500.",
    specs: [
      ["Type", "Forged Body – Screwed Bonnet & OS&Y Bonnet"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", "15 NB to 50 NB"],
      ["End Connections", "Threaded"],
      ["Pressure Rating", "Class #800 to #4500"],
    ],
    applications: ["Steam & condensate lines", "Process piping", "Boiler feed", "High pressure utilities"],
  },
  {
    id: "gate-valve",
    name: "Gate Valve",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/gate-valve.jpg"),
    description: "Cast body screwed bonnet gate valves for full-bore on/off isolation.",
    overview:
      "Casting body gate valves with screwed bonnet and rising stem for full-bore, low pressure-drop isolation. Available in stainless steel, carbon steel and bronze with threaded ends.",
    specs: [
      ["Type", "Casting Body – Screwed Bonnet"],
      ["M.O.C", "Stainless Steel / Carbon Steel / Bronze"],
      ["Size", "15 NB to 50 NB"],
      ["End Connections", "Threaded"],
      ["Pressure Rating", "Class #800"],
    ],
    applications: ["Water & utility isolation", "Process piping", "Fire water lines", "Plant utilities"],
  },
  {
    id: "non-return-valve",
    name: "Non Return Valve",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/non-return-valve.jpg"),
    description: "Inline non-return (check) valves preventing reverse flow in high pressure instrumentation lines.",
    overview:
      "Compact inline check valves that allow flow in one direction and close automatically against reverse flow. Suitable for high pressure duty with a low cracking pressure.",
    specs: [
      ["Type", "Inline"],
      ["M.O.C", "Stainless Steel / Carbon Steel / Alloy Steel / Brass"],
      ["Size", '1/4" to 2"'],
      ["End Connections", "NPT / BSP / BSPT / Tube OD / SW"],
      ["Pressure Rating", "10000 PSI · Cracking Pressure 1 kg/cm²"],
    ],
    applications: ["Pump discharge protection", "Compressor lines", "Sampling systems", "Hydraulic circuits"],
  },
  {
    id: "relief-valves",
    name: "Relief Valves",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/relief-valves.jpg"),
    description: "Spring-loaded relief valves with externally adjustable set pressure, to protect lines and equipment from over-pressure.",
    overview:
      "Relief valves protect instrumentation lines, pumps and vessels by opening when the system pressure reaches the set pressure and closing again once it returns to normal. The set pressure is adjusted from outside the valve and can be lock-wired. Tell us your set pressure, media and connection size and we will supply the right spring and seal.",
    specs: [
      ["Type", "Spring Loaded, Externally Adjustable"],
      ["M.O.C", "SS 316 / Duplex / Monel / Hastelloy"],
      ["Size", '1/8" to 1/2" & 6 mm to 12 mm OD'],
      ["End Connections", "NPT / BSP / BSPT (Male & Female) / Tube OD"],
      ["Set Pressure", "10 PSI to 6000 PSI"],
      ["Spring Ranges", "Low pressure: 10–225 PSI · High pressure: 50–6000 PSI"],
      ["Orifice", "3.6 mm / 4.8 mm"],
      ["Seals", "Viton (standard) / Buna-N / EPDM"],
    ],
    applications: ["Pump & compressor protection", "Hydraulic test rigs", "Gas cylinder panels", "Pressure vessels"],
  },
  {
    id: "toggle-valves",
    name: "Toggle Valves",
    brand: "WIN-VAL",
    category: "Valves",
    image: asset("/images/products/toggle-valves.jpg"),
    description: "Compact lever-operated toggle valves for quick on/off control of low pressure instrument and gas lines.",
    overview:
      "Toggle valves open and close with a single flick of the lever, so the operator can see at a glance whether the line is on or off. The compact body can be mounted on a panel and is available in straight and angle patterns, with tube or threaded ends.",
    specs: [
      ["Type", "Quick On/Off Lever, Panel Mountable"],
      ["Pattern", "Straight / Angle"],
      ["M.O.C", "SS 316 / Brass"],
      ["Size", '1/8" & 1/4"'],
      ["End Connections", "Tube OD / NPT (Male & Female)"],
      ["Pressure Rating", "300 PSI at 20°C"],
      ["Temperature Range", "-28°C to 93°C"],
      ["Orifice", "2.3 mm to 3.3 mm"],
      ["Seat & Seals", "PTFE seat · Viton O-ring (standard) / Buna-N / EPDM"],
    ],
    applications: ["Instrument air lines", "Gas sampling panels", "Laboratory & analyser systems", "Test benches"],
  },
  {
    id: "valve-fittings",
    name: "Valve Fittings",
    brand: "WIN-FIT",
    category: "Valves",
    image: asset("/images/products/valve-fittings.jpg"),
    description: "Sealant injectors, check valves and vent & drain plugs for valve maintenance and high pressure service.",
    overview:
      "Valve accessories for maintenance and protection: sealant injection fittings, inline check valves and vent & drain plugs, machined in stainless, carbon, alloy and nickel alloy steels for 10000 PSI service.",
    specs: [
      ["Type", "Sealant Injector / Check Valve / Vent & Drain Plug"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 1"'],
      ["End Connections", "NPT / BSP / BSPT / UNF / Metric"],
      ["Pressure Rating", "10000 PSI"],
    ],
    applications: ["Valve sealant injection", "Body cavity drains", "Pipeline valve maintenance", "Wellhead equipment"],
  },
  {
    id: "quick-release-coupling",
    name: "Quick Release Coupling",
    brand: "WIN-FIT",
    category: "Valves",
    image: asset("/images/products/quick-release-coupling.jpg"),
    description: "Single check and double check quick release couplings for fast, tool-free line connection.",
    overview:
      "Quick release couplings in single check and double check configurations allow rapid connection and disconnection of fluid lines without tools or spillage.",
    specs: [
      ["Type", "Single Check / Double Check"],
      ["M.O.C", "Stainless Steel / Carbon Steel / Brass"],
      ["Size", '1/8" to 2"'],
      ["End Connections", "NPT / BSP / Hose End"],
      ["Pressure Rating", "150 PSI to 6000 PSI"],
    ],
    applications: ["Hydraulic equipment", "Test benches", "Pneumatic tooling", "Fluid transfer"],
  },
  {
    id: "tube-fittings",
    name: "Tube Fittings",
    brand: "WIN-LOK",
    category: "Tube & High Pressure Fittings",
    image: asset("/images/products/tube-fittings.jpg"),
    description: "Double ferrule compression tube fittings – connectors, unions, elbows, tees, crosses, plugs and caps.",
    overview:
      "WIN-LOK double ferrule tube fittings provide a leak-tight, torque-free seal on instrumentation tubing. The complete range covers male and female connectors, unions, bulkhead unions, crosses, elbows, tees, tube plugs and caps.",
    hideVariantCount: true,
    variants: TUBE_FITTINGS,
    variantGroups: TUBE_FITTING_GROUPS,
    specs: [
      ["Type", "Male / Female Connectors, Union, Bulkhead Union, Cross, Elbow, Tee, Adaptors, Tube Plug & Tube Cap"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 1"'],
      ["End Connections", "NPT / BSP / BSPT / UNF / Metric"],
      ["Pressure Rating", "Up to 9000 PSI"],
    ],
    applications: ["Instrument impulse lines", "Analyzer sampling systems", "Hydraulic & pneumatic tubing", "Gas distribution panels"],
  },
  {
    id: "high-pressure-fittings",
    name: "High Pressure Fittings",
    brand: "WIN-LOK",
    category: "Tube & High Pressure Fittings",
    image: asset("/images/products/high-pressure-fittings.jpg"),
    description: "Coned and threaded high pressure fittings, tubing, adapters and couplings for tube connections up to 60000 PSI.",
    overview:
      "The complete coned and threaded range for ultra high pressure service up to 60000 PSI: glands, collars, plugs, caps, unions, elbows, tees, crosses, tubing and nipples, plus adapters and couplings to medium pressure, NPT, JIC, Type M and tube fitting ends.",
    hideVariantCount: true,
    menuGroups: true,
    variants: HIGH_PRESSURE_FITTINGS,
    variantGroups: HIGH_PRESSURE_FITTING_GROUPS,
    specs: [
      ["Type", "Glands, Collars, Plugs, Caps, Unions, Elbow, Tee, Cross, Tubing, Nipples, Adapters & Couplings"],
      ["M.O.C", "Stainless Steel / Carbon Steel / Brass"],
      ["Size", '1/4" to 3/4" (suitable for tube connection)'],
      ["End Connections", "Coned & Threaded (UNF / Metric) · NPT / JIC / Type M adapters"],
      ["Pressure Rating", "10000 PSI to 60000 PSI"],
    ],
    applications: ["Hydrostatic test systems", "Water-jet & intensifier lines", "Research & defence labs", "Chemical injection"],
  },
  {
    id: "couplings",
    name: "Couplings",
    brand: "WIN-FIT",
    category: "Pipe Fittings",
    image: asset("/images/products/couplings.jpg"),
    description: "Half, full, reducer, hex and 3 pc couplings with threaded or socket weld ends.",
    overview:
      "The complete WIN-FIT coupling range, machined from certified bar stock: half, full, reducer and hex couplings, and 3 pc couplings (unions) that open for maintenance. Supplied with threaded or socket weld ends.",
    hideVariantCount: true,
    variants: COUPLINGS,
    variantGroups: COUPLING_GROUPS,
    specs: [
      ["Type", "Half, Full, Reducer, Hex & 3 Pc Coupling (Union)"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 2"'],
      ["End Connections", "NPT / BSP / BSPT / UNF / Metric / Socket Weld"],
      ["Pressure Rating", "Up to 10000 PSI"],
    ],
    applications: ["Process piping", "Instrument hook-ups", "Utility headers", "OEM equipment"],
  },
  {
    id: "elbows-tees-cross",
    name: "Elbows, Tees & Cross",
    brand: "WIN-FIT",
    category: "Pipe Fittings",
    image: asset("/images/products/elbows-tees-cross.jpg"),
    description: "90° and 45° elbows, street elbows, equal and unequal tees and crosses for turning and branching threaded lines.",
    overview:
      "WIN-FIT forged elbows, tees and crosses turn, branch and join threaded pipe lines. The range covers 90° and 45° elbows, street elbows, equal and unequal tees and crosses, in all common thread forms.",
    hideVariantCount: true,
    menuRange: false,
    variants: ELBOWS_TEES_CROSS,
    variantGroups: ELBOW_TEE_CROSS_GROUPS,
    specs: [
      ["Type", "90° & 45° Elbow, Street Elbow, Equal & Unequal Tee, Cross"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 2"'],
      ["End Connections", "NPT / BSP / BSPT / UNF / Metric"],
      ["Pressure Rating", "Up to 10000 PSI"],
    ],
    applications: ["Process piping", "Instrument hook-ups", "Utility headers", "OEM equipment"],
  },
  {
    id: "pipe-nipples",
    name: "Pipe Nipples",
    brand: "WIN-FIT",
    category: "Pipe Fittings",
    image: asset("/images/products/pipe-nipples.jpg"),
    description: "Hex nipples, reducing hex nipples, barrel nipples and swage nipples for joining and reducing threaded lines.",
    overview:
      "WIN-FIT pipe nipples join female threaded valves, fittings and ports, or step a line down to a smaller size. The range covers hex, reducing hex, barrel and swage nipples, with threaded, plain or bevelled ends.",
    hideVariantCount: true,
    menuRange: false,
    variants: PIPE_NIPPLES,
    variantGroups: PIPE_NIPPLE_GROUPS,
    specs: [
      ["Type", "Hex, Reducing Hex, Barrel & Swage Nipple"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 2"'],
      ["End Connections", "NPT / BSP / BSPT / Plain / Bevelled"],
      ["Pressure Rating", "Class 3000 / 6000 · SCH 40 to SCH XXS"],
    ],
    applications: ["Instrument hook-ups", "Process piping", "Vent & drain points", "Skid piping"],
  },
  {
    id: "plugs-caps-bushes",
    name: "Plugs, Caps & Bushes",
    brand: "WIN-FIT",
    category: "Pipe Fittings",
    image: asset("/images/products/plugs-caps-bushes.jpg"),
    description: "Hex head plugs, pipe caps and hex reducing bushes for closing or reducing threaded ends.",
    overview:
      "WIN-FIT plugs and caps close unused ports and pipe ends, and reducing bushes bring a larger port down to a smaller thread. All are made to go with Class 3000 and Class 6000 pipe fittings.",
    hideVariantCount: true,
    menuRange: false,
    variants: PLUGS_CAPS_BUSHES,
    variantGroups: PLUG_CAP_BUSH_GROUPS,
    specs: [
      ["Type", "Hex Head Plug, Pipe Cap, Hex Reducing Bush"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 2"'],
      ["End Connections", "NPT / BSP / BSPT / Socket Weld"],
      ["Pressure Rating", "Class 3000 / 6000"],
    ],
    applications: ["Unused instrument ports", "Vent & drain points", "Hydrostatic testing", "Gauge connections"],
  },
  {
    id: "branch-outlets",
    name: "Branch Outlets",
    brand: "WIN-FIT",
    category: "Pipe Fittings",
    image: asset("/images/products/branch-outlets.jpg"),
    description: "Butt weld, threaded and socket weld outlets for taking a branch off a pipe.",
    overview:
      "WIN-FIT branch outlets are welded on to a run pipe to give a strong branch connection without cutting in a tee. They are supplied with butt weld, threaded or socket weld ends.",
    hideVariantCount: true,
    menuRange: false,
    variants: BRANCH_OUTLETS,
    variantGroups: BRANCH_OUTLET_GROUPS,
    specs: [
      ["Type", "Butt Weld, Threaded & Socket Weld Outlet"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 2"'],
      ["End Connections", "BW / SW / NPT / BSP / BSPT"],
      ["Pressure Rating", "Class 3000 / 6000 · SCH 40 to SCH XXS"],
    ],
    applications: ["Process piping branches", "Pressure gauge take-offs", "Pipe headers", "Utility lines"],
  },
  {
    id: "flanges",
    name: "Flanges",
    brand: "WIN-FIT",
    category: "Pipe Fittings",
    image: asset("/images/products/flanges.jpg"),
    description: "Slip-on, weld neck, socket weld, threaded, lap joint, collar, blind, RTJ, spectacle and BS-10 table flanges.",
    overview:
      "WIN-FIT flanges join pipes, valves and equipment with a bolted joint that can be opened for maintenance. The range covers slip-on, weld neck, socket weld, threaded, lap joint, collar, blind (BLRF), RTJ, spectacle and BS-10 table flanges.",
    hideVariantCount: true,
    menuRange: false,
    variants: FLANGES,
    variantGroups: FLANGE_GROUPS,
    specs: [
      ["Type", "Slip-On, Weld Neck, Socket Weld, Threaded, Lap Joint, Collar, Blind (BLRF), RTJ, Spectacle, BS-10 Table"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/2" to 24"'],
      ["End Connections", "Raised Face / Flat Face / RTJ"],
      ["Pressure Rating", "Class 150 to 2500 · BS 10 Table D / E / F / H"],
    ],
    applications: ["Refinery & petrochemical piping", "Pump & valve connections", "Vessel nozzles", "Utility lines"],
  },
  {
    id: "buttweld-fittings",
    name: "Buttweld Fittings",
    brand: "WIN-FIT",
    category: "Pipe Fittings",
    image: asset("/images/products/buttweld-fittings.jpg"),
    description: "Elbows, long bends, U-bends, tees, concentric and eccentric reducers, caps and short and long stub ends.",
    overview:
      "WIN-FIT buttweld fittings are welded straight on to the pipe for a smooth, permanent, full strength line. The range covers elbows, long bends, U-bends, tees, concentric and eccentric reducers, caps and stub ends, all with bevelled ends.",
    hideVariantCount: true,
    menuRange: false,
    variants: BUTTWELD_FITTINGS,
    variantGroups: BUTTWELD_GROUPS,
    specs: [
      ["Type", "Elbow, Long Bend, U-Bend, Tee, Concentric & Eccentric Reducer, Cap, Short & Long Stub End"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/2" to 24"'],
      ["End Connections", "Butt Weld"],
      ["Pressure Rating", "SCH 10S to SCH XXS"],
    ],
    applications: ["Process piping", "Steam & hot water lines", "Pipe headers", "Heat exchangers"],
  },
  {
    id: "condensate-seal-pot",
    name: "Condensate / Seal Pot",
    brand: "WIN-FIT",
    category: "Instrumentation & Engineering Products",
    image: asset("/images/products/condensate-seal-pot.jpg"),
    description: "3-way and 4-way condensate pots and seal pots for steam and DP flow measurement installations.",
    overview:
      "Condensate pots and seal pots maintain a constant liquid head in impulse lines on steam and condensing vapour services, protecting transmitters from high temperature and ensuring accurate DP measurement.",
    specs: [
      ["Type", "3 Way / 4 Way"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '2" to 6"'],
      ["End Connections", "NPT / BSP / BSPT / SW"],
      ["Pressure Rating", "SCH 40 to SCH XXS"],
    ],
    applications: ["Steam flow measurement", "Boiler drum level", "DP transmitter hook-ups", "Condensing vapour service"],
  },
  {
    id: "air-header",
    name: "Air Header",
    brand: "WIN-FIT",
    category: "Instrumentation & Engineering Products",
    image: asset("/images/products/air-header.jpg"),
    description: "Instrument air distribution headers from bar stock or seamless pipe with needle or ball valve outlets.",
    overview:
      "Instrument air headers distribute clean, dry air to multiple field instruments from a single supply. Built from bar stock or seamless pipe with threaded, socket welded or flanged inlets and needle or ball valve outlets and drains.",
    specs: [
      ["Type", "Bar Stock & Seamless Pipe"],
      ["M.O.C", "Stainless Steel / Carbon Steel"],
      ["Inlet Size", '1/4" to 2" – Threaded / Socket Welded / Flanged – Needle Valve / Ball Valve'],
      ["Outlet Size & Drain", '1/4" to 1" – Threaded / Socket Welded – Needle Valve / Ball Valve'],
    ],
    applications: ["Instrument air distribution", "Control valve actuator supply", "Analyzer shelters", "Pneumatic panels"],
  },
  {
    id: "syphon",
    name: "Syphon",
    brand: "WIN-FIT",
    category: "Instrumentation & Engineering Products",
    image: asset("/images/products/syphon.jpg"),
    description: "U-bend and Q-bend (pigtail) syphons to protect pressure gauges from steam and hot media.",
    overview:
      "Gauge syphons trap condensate to isolate pressure gauges and switches from high temperature steam and hot vapours. Available in U-bend and Q-bend (pigtail) forms from seamless pipe.",
    specs: [
      ["Type", "U Bend / Q Bend"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Size", '1/8" to 1/2"'],
      ["End Connections", "NPT / BSP / BSPT / SW"],
      ["Pressure Rating", "SCH 40 to SCH XXS"],
    ],
    applications: ["Steam pressure gauges", "Boilers", "Hot water systems", "Pressure switches"],
  },
  {
    id: "thermowells",
    name: "Thermowells",
    brand: "WIN-FIT",
    category: "Instrumentation & Engineering Products",
    image: asset("/images/products/thermowells.jpg"),
    description: "Threaded, flanged and weld-in thermowells protecting temperature sensors in process streams.",
    overview:
      "Thermowells are tubular fittings used to protect temperature sensors installed in industrial processes. A thermowell consists of a tube closed at one end and mounted in the process stream; the thermometer, thermocouple or RTD is inserted into the open end. Manufactured to customer drawings in threaded, flanged and weld-in styles.",
    specs: [
      ["Type", "Threaded / Flanged / Weld-in – Straight, Tapered & Stepped"],
      ["M.O.C", SS_CS_AS_NI.join(" / ")],
      ["Insertion Length", "As per customer drawing"],
      ["End Connections", "Threaded / Flanged / Socket Welded"],
    ],
    applications: ["Reactors & vessels", "Pipelines", "Boilers & furnaces", "Heat exchangers"],
  },
  {
    id: "cover-fasteners",
    name: "Cover Fasteners",
    brand: "WIN-FIT",
    category: "Instrumentation & Engineering Products",
    image: asset("/images/products/cover-fasteners.jpg"),
    description: "Quick release cam lever fasteners that hold covers down firmly and open by hand, without tools.",
    overview:
      "Cover fasteners clamp down removable covers and panels. The base bar is fixed with two screws, and the clamp plate presses on the covers on both sides when the cam lever is pushed over. Lifting the lever releases the covers for inspection or cleaning, with no spanner needed.",
    specs: [
      ["Type", "Cam Lever, Quick Release"],
      ["Clamping", "Two-side clamp plate"],
      ["M.O.C", "Moulded engineering plastic, metal pivot pin"],
      ["Mounting", "Base bar with 2 fixing holes"],
      ["Size", "As per sample or drawing"],
    ],
    applications: ["Equipment & machine covers", "Inspection covers", "Tank & trough covers", "Removable panels"],
  },
  {
    id: "acrylic-screen-wiper",
    name: "Acrylic Screen Wiper",
    brand: "WIN-FIT",
    category: "Instrumentation & Engineering Products",
    image: asset("/images/products/acrylic-screen-wiper.jpg"),
    description: "Clear acrylic viewing screen with a hand-operated wiper to clean the inside face without opening the vessel.",
    overview:
      "The acrylic screen wiper is a bolted viewing window with a built-in wiper. Turning the handle outside moves the blade across the inside face, clearing condensation, splashes and product build-up, so the process can be seen without removing the cover.",
    specs: [
      ["Type", "Hand Operated, Centre Mounted Wiper"],
      ["Mounting", "Bolted, holes to suit your flange"],
      ["Screen", "Clear acrylic disc"],
      ["Handle & Shaft", "Stainless Steel"],
      ["Wiper Blade", "Silicone rubber / PTFE / EPDM"],
      ["Size", "Disc 100 to 300 mm dia, 15 to 45 mm thick · other sizes and bolt holes to drawing"],
    ],
    applications: ["Tank & vessel viewing windows", "Mixers & agitators", "Filters & separators", "Water treatment plants"],
  },
];

export const WHY_US = [
  { title: "Wide Material Range", text: "Stainless, carbon, alloy and nickel alloy steels, brass and bronze – matched to your pressure, temperature and media." },
  { title: "High Pressure Capability", text: "Needle valves to 20000 PSI, check valves to 10000 PSI and high pressure fittings up to 60000 PSI." },
  { title: "Design & Development", text: "In-house design, development and production with an accent on quality and continuous R&D." },
  { title: "Built to Drawing", text: "Thermowells, headers, pots and special components manufactured to your specifications." },
];

export const FAQS = [
  { q: "What products does Win Process Control Engineering manufacture?", a: "We manufacture instrumentation valves (manifold, ball, needle, globe, gate and non-return valves), tube and pipe fittings, pipe nipples, plugs, caps, bushes, branch outlets, flanges and buttweld fittings, high pressure fittings, valve fittings, quick release couplings, condensate / seal pots, air headers, syphons and thermowells." },
  { q: "Which materials are available?", a: "Products are offered in stainless steel, carbon steel, alloy steel, nickel alloy, brass and bronze." },
  { q: "Where is Win Process Control Engineering located?", a: "Our works are at No. 14/41, Kavarai Street, Athipet, Ambattur, Chennai – 600 058, and our registered office is at E-15, 2nd Floor, Agni Estate Foundations, Pambai Salai, ICF Colony, Athipet, Chennai." },
  { q: "Which industries do you serve?", a: "Our products are used across petrochemical, semiconductor, energy, food, biotechnology, pharmaceutical, defence, pulp & paper and mining industries." },
];
