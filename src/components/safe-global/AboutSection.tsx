"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Breadcrumb from "@/components/safe-global/Breadcrumb";
import {
  ArrowRight,
  Shield,
  CheckCircle2,
  Cpu,
  Layers,
  Activity,
  Zap,
  Server,
  Radio,
  FileText,
  Factory,
  Flame,
  HardHat,
  Truck,
  HeartPulse,
  Pickaxe,
  Building2,
  Database,
  Sliders,
  Eye,
} from "lucide-react";

// ─── 4 Unified Product Pillars ───────────────────────────────────────────────
const platformPillars = [
  {
    code: "PIL-01",
    title: "Edge Computer Vision (Vision-AI-OS)",
    tag: "REAL-TIME PERCEPTION",
    description:
      "Transforms existing CCTV and IP camera networks into proactive hazard detection engines without cloud bandwidth overhead.",
    modules: [
      "Multi-Class PPE & Gear Verification (Hard hats, Hi-Vis, eyewear, harnesses)",
      "3D Spatial Geofencing & Polygonal Hazardous Zone Boundaries",
      "Markerless Ergonomics & Biomechanical Posture Scoring (RULA / REBA)",
      "Industrial Vehicle Telemetry, Forklift Trajectories & Collision Cones",
      "Surface Anomaly Detection (Spills, blocked emergency egress, early smoke)",
      "Access Control & Turnstile Gate Vision Verification (Wiegand / OSDP)",
    ],
  },
  {
    code: "PIL-02",
    title: "Comprehensive EHS Management Suite",
    tag: "INCIDENT & RISK WORKFLOWS",
    description:
      "Digitizes environmental health, safety, and compliance workflows with automated root-cause analysis and instant regulatory reporting.",
    modules: [
      "Mobile Incident Reporting with Offline Mode & GPS Evidence Capture",
      "AI-Powered Root Cause Analysis (5 Whys & Fishbone Frameworks)",
      "Automated CAPA Tracking, Escalation & Supervisor Verification",
      "Digital Permit to Work (PTW) with Clash Detection & LOTO Verification",
      "Dynamic 5x5 Risk Matrices & Automated Job Safety Analysis (JSA / JHA)",
      "Process Safety Management (PSM) & Digital Management of Change (MOC)",
    ],
  },
  {
    code: "PIL-03",
    title: "Cloud-Native Enterprise ERP Platform",
    tag: "UNIFIED OPERATIONS",
    description:
      "Hybrid enterprise resource planning unifying core financials, supply chain, and workforce operations with seamless corporate ledger sync.",
    modules: [
      "Financial Management (Multi-Currency General Ledger, AP/AR, Tax Engine)",
      "Supply Chain & Multi-Warehouse WMS with Barcode / RFID Integration",
      "HR & Workforce Management (Global Payroll, Attendance, Performance LMS)",
      "Enterprise Asset Management (Fixed Assets, Depreciation, PM Schedules)",
      "Project Costing, Resource Allocation & Earned Value Analytics",
      "Manufacturing MRP (Bill of Materials, Work Orders, Shop Floor QC)",
    ],
  },
  {
    code: "PIL-04",
    title: "IIoT Sensor Fusion & Connected Worker",
    tag: "TELEMETRY & HARDWARE INTERLOCKS",
    description:
      "Integrates multi-gas monitors, environmental telemetry, and industrial control systems for deterministic emergency intervention.",
    modules: [
      "Universal Sensor Hub Supporting 1000+ Device Types (Gas, Temp, Acoustic)",
      "Connected Worker Wearables (Smart Helmets, Biometric Fatigue Indicators)",
      "Direct PLC / SCADA Machine Interlocks & Perimeter E-Stops (< 45ms)",
      "Multi-Channel Actuation (Audio Sirens, Warning Strobes, Mobile Push)",
      "Predictive Sensor Calibration & False Alarm Suppression",
      "2D/3D Geospatial Facility Hazard Heatmaps with 30-Second Refresh",
    ],
  },
];

// ─── 4 Foundational Operating Principles ─────────────────────────────────────
const operatingPrinciples = [
  {
    number: "01",
    title: "Zero Compromise on Human Life",
    summary:
      "Safety is not a quarterly compliance checkbox; it is a fundamental human right. Every perception model, sensor pipeline, and edge trigger is engineered with zero tolerance for preventable harm.",
  },
  {
    number: "02",
    title: "Edge-First Worker Privacy",
    summary:
      "We believe safety intelligence must respect worker dignity. Safeglobal executes 100% on-premise local inference with automated facial and license plate de-identification at the edge.",
  },
  {
    number: "03",
    title: "Hardware-Agnostic Interoperability",
    summary:
      "No proprietary hardware lock-in. Our software layers over any existing CCTV, IP camera, SCADA PLC, and SAP/ERP systems via open protocols (ONVIF, RTSP, OPC-UA, Modbus, REST).",
  },
  {
    number: "04",
    title: "Scientific Rigor & Zero Hallucinations",
    summary:
      "Industrial environments demand absolute predictability. Our models are trained on heavy-industry telemetry, delivering sub-second edge response and zero false-positive suppression.",
  },
];

// ─── Supported Industry Environments ─────────────────────────────────────────
const industryEnvironments = [
  {
    icon: Factory,
    name: "Manufacturing & Assembly",
    hazards: "Machine guarding, robotic cell perimeters, ergonomic repetitive strain, automated LOTO verification.",
  },
  {
    icon: Flame,
    name: "Chemical Processing",
    hazards: "Sub-second toxic gas detection, chemical segregation validation, automated EPA compliance, rapid spill containment.",
  },
  {
    icon: HardHat,
    name: "Construction & Infrastructure",
    hazards: "Crane perimeter fall detection, heavy equipment proximity alerts, geotechnical trench monitoring, digital PTW.",
  },
  {
    icon: Zap,
    name: "Oil & Gas Operations",
    hazards: "Explosive atmosphere monitoring, hot work validation, real-time confined space tracking, refinery safety interlocks.",
  },
  {
    icon: HeartPulse,
    name: "Healthcare & Clinical",
    hazards: "Staff violence prevention, biohazard disposal compliance, patient lift mechanics vision AI, radiation dosimetry.",
  },
  {
    icon: Truck,
    name: "Logistics & Warehousing",
    hazards: "Forklift collision cones, pedestrian crosswalk radar, racking load integrity, smart container climate tracking.",
  },
  {
    icon: Pickaxe,
    name: "Mining & Extraction",
    hazards: "Underground multi-gas ventilation control, micro-seismic geotechnical warnings, equipment vibration diagnostics.",
  },
  {
    icon: Building2,
    name: "Cleanrooms & Life Sciences",
    hazards: "Gowning compliance verification, continuous differential particulate monitoring, automated regulatory audit trails.",
  },
];

// ─── 3-Tier Integration Architecture ─────────────────────────────────────────
const architectureTiers = [
  {
    step: "TIER 01",
    title: "Ingestion & Edge Perception",
    description:
      "Connects to existing CCTV, IP cameras, and IIoT sensor grids via RTSP, ONVIF (Profile S/G/T), and MQTT. Runs 100% on-premise inference with zero video cloud streaming.",
  },
  {
    step: "TIER 02",
    title: "Industrial Control & Actuation",
    description:
      "Integrates with facility PLCs, SCADA systems, Modbus TCP, OPC-UA, and optical relays to actuate machine stops, acoustic alarms, and access turnstiles in under 45ms.",
  },
  {
    step: "TIER 03",
    title: "Enterprise Core Integration",
    description:
      "Synchronizes event telemetry, automated incident logs, and maintenance work orders bi-directionally with SAP S/4HANA, Oracle, and Safeglobal Cloud ERP.",
  },
];

export default function AboutSection() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-safeglobal selection:text-white">
      {/* ─── 1. Architectural Dark Hero Header ─────────────────────────────── */}
      <section className="bg-[#0e1219] text-white pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-[#222836]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumb items={[{ label: "About Us" }]} />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2d3340] bg-[#161a22] text-neutral-300 text-xs font-mono uppercase tracking-wider mb-6">
            <span className="w-2 h-2 bg-safeglobal shrink-0" />
            <span>ORGANIZATION // CORPORATE PROFILE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[1.08] text-white">
                Engineering <br />
                <span className="text-safeglobal">Workplace Safety</span> <br />
                Intelligence
              </h1>

              <p className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl font-normal">
                Safeglobal is the enterprise technology partner delivering an integrated AI safety intelligence, connected worker IoT, and cloud-native ERP ecosystem for high-hazard and asset-intensive industries worldwide.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 justify-end">
              <Button
                size="lg"
                asChild
                className="bg-safeglobal hover:bg-safeglobal-dark text-white rounded-none border border-safeglobal px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider shadow-none text-center"
              >
                <Link href="/contact">
                  Schedule Consultation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-[#2d3340] bg-[#12161f] text-neutral-300 hover:text-white hover:bg-[#1a202c] rounded-none px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-center"
              >
                <Link href="#pillars">
                  Platform Architecture
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. The Origin & Mission ───────────────────────────────────────── */}
      <section id="mission" className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Mission Narrative */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-slate-300 bg-slate-100 text-slate-700 text-xs font-mono uppercase tracking-wider mb-4">
                <span>OUR PURPOSE</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-slate-900 leading-tight">
                Shifting Industrial Safety from Reactive Paperwork to Real-Time Prevention
              </h2>

              <div className="mt-6 space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Historically, occupational health and safety (EHS) operated in the rearview mirror. Safety teams spent weeks compiling incident reports, conducting sample-based manual audits, and reviewing video footage only <em>after</em> an incident occurred.
                </p>
                <p>
                  Safeglobal was founded to build a proactive operational layer: <strong>connecting camera infrastructure, IoT sensors, and enterprise workflows</strong> so that hazardous conditions are identified and mitigated in milliseconds.
                </p>
                <p>
                  By unifying edge computer vision with native ERP modules (Financials, Supply Chain, Asset Maintenance, HR), Safeglobal gives leadership a single, continuous source of operational truth across every facility.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 gap-4 text-xs font-mono text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-safeglobal shrink-0" />
                  <span>Sub-Second Edge Alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-safeglobal shrink-0" />
                  <span>Integrated EHS & ERP</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-safeglobal shrink-0" />
                  <span>100% Local Edge Privacy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-safeglobal shrink-0" />
                  <span>Hardware-Agnostic Setup</span>
                </div>
              </div>
            </div>

            {/* Industrial Facility Viewport */}
            <div className="lg:col-span-6 border border-slate-300 bg-slate-50 p-3">
              <div className="flex justify-between items-center px-2 pb-2 mb-2 border-b border-slate-200 text-xs font-mono text-slate-500">
                <span className="font-semibold text-slate-800 uppercase">ENTERPRISE SAFETY PLATFORM</span>
                <span>FACILITY BLUEPRINT</span>
              </div>

              <div className="relative aspect-[4/3] w-full border border-slate-300 bg-slate-200 overflow-hidden">
                <img
                  src="/images/smart-factory.png"
                  alt="Modern Connected Industrial Facility"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-2.5 px-2 flex justify-between items-center text-xs font-mono text-slate-600">
                <span>SAFEGLOBAL CONNECTED OPERATIONS</span>
                <span className="text-safeglobal font-semibold">EDGE + CLOUD HYBRID</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Unified Product Pillars ────────────────────────────────────── */}
      <section id="pillars" className="py-20 lg:py-28 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-slate-300">
            <div>
              <p className="text-xs font-mono text-safeglobal uppercase tracking-widest">PRODUCT ARCHITECTURE</p>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-slate-900 mt-1">
                The 4 Core Platform Pillars
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-500 mt-2 md:mt-0">
              MODULAR, INTEROPERABLE ENTERPRISE SYSTEM
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {platformPillars.map((pillar) => (
              <div
                key={pillar.code}
                className="border border-slate-300 bg-white p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                    <span className="text-xs font-mono font-bold text-safeglobal">{pillar.code}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 border border-slate-300 bg-slate-100 text-slate-700 uppercase">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold uppercase tracking-tight text-slate-900 mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {pillar.description}
                  </p>

                  <div className="border-t border-slate-200 pt-4 space-y-2 font-mono text-xs text-slate-700">
                    {pillar.modules.map((mod, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-safeglobal shrink-0">■</span>
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. Operating Principles ───────────────────────────────────────── */}
      <section id="principles" className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-slate-300">
            <div>
              <p className="text-xs font-mono text-safeglobal uppercase tracking-widest">FOUNDATIONAL VALUES</p>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-slate-900 mt-1">
                Core Operating Principles
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-500 mt-2 md:mt-0">
              GUIDING EVERY ALGORITHM & ARCHITECTURAL DECISION
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {operatingPrinciples.map((item) => (
              <div
                key={item.number}
                className="border border-slate-300 bg-[#f8fafc] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                    <span className="text-lg font-mono font-bold text-safeglobal">{item.number}</span>
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">PRINCIPLE</span>
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Supported Industry Sectors ─────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-slate-300">
            <div>
              <p className="text-xs font-mono text-safeglobal uppercase tracking-widest">INDUSTRY SPECIALIZATIONS</p>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-slate-900 mt-1">
                Engineered for High-Hazard Environments
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-500 mt-2 md:mt-0">
              TAILORED HAZARD MODELS ACROSS 8 SECTORS
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industryEnvironments.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="border border-slate-300 bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                      <Icon className="w-5 h-5 text-safeglobal" />
                    </div>
                    <h3 className="text-base font-bold uppercase tracking-tight text-slate-900 mb-2">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      {ind.hazards}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 6. Integration Architecture ───────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-slate-300">
            <div>
              <p className="text-xs font-mono text-safeglobal uppercase tracking-widest">SYSTEM BLUEPRINT</p>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-slate-900 mt-1">
                Enterprise Integration Topology
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-500 mt-2 md:mt-0">
              3-TIER CONNECTED DEPLOYMENT MODEL
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {architectureTiers.map((tier) => (
              <div
                key={tier.step}
                className="border border-slate-300 bg-[#f8fafc] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="pb-3 mb-4 border-b border-slate-200">
                    <span className="text-xs font-mono font-bold text-safeglobal">{tier.step}</span>
                  </div>
                  <h3 className="text-base font-bold uppercase tracking-tight text-slate-900 mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tier.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. Corporate Contact & Consultation CTA ───────────────────────── */}
      <section className="py-20 lg:py-28 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-300 bg-white p-8 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-slate-300 bg-slate-100 text-xs font-mono text-safeglobal uppercase tracking-wider mb-4">
                  <span>ENTERPRISE COLLABORATION</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-slate-900">
                  Partner with Safeglobal Engineering
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Connect with our solutions engineering team to evaluate technical feasibility, camera infrastructure readiness, ERP module alignment, and pilot sizing for your enterprise.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                <Button
                  size="lg"
                  asChild
                  className="bg-safeglobal hover:bg-safeglobal-dark text-white rounded-none border border-safeglobal px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-center shadow-none"
                >
                  <Link href="/contact">
                    Schedule Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="border-slate-300 bg-slate-50 text-slate-800 hover:text-black hover:bg-slate-100 rounded-none px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-center"
                >
                  <Link href="/erp">
                    Explore ERP Solutions
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
