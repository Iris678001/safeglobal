import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Breadcrumb from "@/components/safe-global/Breadcrumb";
import {
  ArrowRight,
  Camera,
  Server,
  Radio,
  Sliders,
  AlertTriangle,
  Activity,
  Layers,
  Cpu,
  Shield,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Computer Vision Safety Platform — Safeglobal | Edge AI Vision",
  description:
    "Industrial-grade computer vision intelligence for proactive EHS management. Real-time PPE compliance, exclusion zone geofencing, markerless ergonomic tracking, and vehicle collision prevention on your existing CCTV infrastructure.",
  openGraph: {
    title: "Computer Vision Safety Platform — Safeglobal | Edge AI Vision",
    description:
      "Real-time PPE compliance, exclusion zone geofencing, ergonomic tracking, and vehicle collision prevention on existing CCTV infrastructure.",
  },
};

// ─── Technical Modules Data ──────────────────────────────────────────────────
const visionEngines = [
  {
    code: "ENG-01",
    tag: "PPE COMPLIANCE",
    title: "Multi-Class PPE & Gear Verification",
    description:
      "High-throughput object classification and spatial verification detecting personal protective equipment across hundreds of simultaneous personnel feeds with sub-second accuracy.",
    specs: [
      { label: "Detected Classes", value: "Hard Hats, Hi-Vis, Glasses, Gloves, Harnesses, Boots" },
      { label: "Inference Latency", value: "< 18ms per frame" },
      { label: "Accuracy Benchmark", value: "99.6% precision at mAP@50" },
      { label: "Trigger Action", value: "Real-time supervisor dispatch & turnstile lockout" },
    ],
    highlight: "Zero false-positive suppression with spatial occlusion modeling.",
  },
  {
    code: "ENG-02",
    tag: "SPATIAL GEOFENCING",
    title: "Dynamic Hazardous Zone Geofencing",
    description:
      "Custom polygonal vector boundaries mapped in 3D camera space. Instantly identifies personnel breach into active robot cells, crane swing arcs, or high-temperature exclusion zones.",
    specs: [
      { label: "Zone Topologies", value: "Dynamic polygonal, radial, corridor, time-gated" },
      { label: "Machine Interlock", value: "Direct PLC / relay tripwire trigger (< 45ms)" },
      { label: "Depth Perception", value: "Monocular depth estimation + multi-camera fusion" },
      { label: "False Alarm Rate", value: "< 0.08% in high-vibration environments" },
    ],
    highlight: "Integrates with optical curtains and automated safety relays.",
  },
  {
    code: "ENG-03",
    tag: "BIOMECHANICS",
    title: "Markerless Posture & Ergonomics (RULA / REBA)",
    description:
      "24-point 3D skeletal estimation evaluating continuous operator body mechanics on assembly lines and manual handling stations without requiring wearables.",
    specs: [
      { label: "Skeletal Points", value: "24 keypoint biomechanical kinematic model" },
      { label: "Scoring Engines", value: "Automated RULA, REBA, and NIOSH lifting equation" },
      { label: "MSD Prevention", value: "Identifies repetitive twist, reach, and strain vectors" },
      { label: "Analytics Output", value: "Cumulative risk heatmaps by workstation shift" },
    ],
    highlight: "Eliminates subjective manual audits with continuous objective data.",
  },
  {
    code: "ENG-04",
    tag: "VEHICLE & FLEET",
    title: "Industrial Vehicle Telemetry & Proximity",
    description:
      "Spatial trajectory extrapolation for forklifts, AGVs, and heavy mobile machinery. Predicts blind-spot pedestrian collisions and enforces speed-zone thresholds.",
    specs: [
      { label: "Object Tracking", value: "Forklifts, reach trucks, AGVs, pedestrians" },
      { label: "Trajectory Horizon", value: "2.5-second predictive forward vector collision cone" },
      { label: "Speed Enforcement", value: "Pixel-calibrated spatial velocity calculation" },
      { label: "Alert Latency", value: "Audible horn & beacon strobe within 80ms" },
    ],
    highlight: "Autonomous trajectory intersection modeling in high-density corridors.",
  },
  {
    code: "ENG-05",
    tag: "ENVIRONMENTAL HAZARD",
    title: "Visual Anomaly, Spill & Pathway Monitoring",
    description:
      "Continuous optical inspection detecting liquid leaks, pathway obstructions, blocked emergency eyewash stations, fire exits, and early-stage smoldering/smoke.",
    specs: [
      { label: "Surface Anomalies", value: "Hydraulic oil, chemical pools, water puddling" },
      { label: "Egress Monitoring", value: "Automated alert for blocked emergency escape paths" },
      { label: "Flame/Smoke Early", value: "Optical volumetric smoke & localized flame detection" },
      { label: "Inspection Cycle", value: "Continuous 24/7 background surface delta scanning" },
    ],
    highlight: "Replaces intermittent daily walkthroughs with 100% uptime scanning.",
  },
  {
    code: "ENG-06",
    tag: "SECURITY & ACCESS",
    title: "Access Control & Turnstile Computer Vision",
    description:
      "Edge-based perimeter gate verification ensuring that only credentialed and fully PPE-compliant contractors enter high-risk operating units.",
    specs: [
      { label: "Badge / Vision Fusion", value: "Double-check badge swipe with PPE verification" },
      { label: "Tailgating Detection", value: "Multi-occupant single-entry breach detection" },
      { label: "Contractor Compliance", value: "Mandatory visual checklist before gate unlatch" },
      { label: "Log Traceability", value: "Tamper-proof visual entry audit timestamps" },
    ],
    highlight: "Hardware-agnostic integration with Wiegand / OSDP access controllers.",
  },
];

// ─── Technical Specifications Matrix ─────────────────────────────────────────
const techSpecs = [
  { parameter: "Video Stream Ingestion", specification: "RTSP, ONVIF (Profile S/G/T), H.264, H.265, WebRTC" },
  { parameter: "Camera Hardware Support", specification: "100% agnostic — any existing IP camera, PTZ, fixed dome, or CCTV" },
  { parameter: "Processing Architecture", specification: "100% On-Premise Edge Appliance (NVIDIA TensorRT / Jetson / RTX Server)" },
  { parameter: "Bandwidth Footprint", specification: "Zero video streaming to cloud; only compressed event telemetry (< 2 Kbps/cam)" },
  { parameter: "Data Privacy & Governance", specification: "Automatic real-time edge facial & license plate blurring (GDPR / ISO 27001)" },
  { parameter: "Alert Delivery SLA", specification: "< 250ms from optical detection to mobile push, audio beacon, or PLC relay" },
  { parameter: "Industrial Integrations", specification: "Modbus TCP, OPC-UA, MQTT, REST Webhooks, SAP S/4HANA, Siemens S7 PLC" },
  { parameter: "Model Retraining Pipeline", specification: "Active learning loop with on-site custom class tuning in 72 hours" },
];

export default function AISafetyMonitoringPage() {
  return (
    <div className="min-h-screen bg-[#0a0c10] text-neutral-100 pb-20 selection:bg-safeglobal selection:text-white">
      {/* ─── Hero Section ──────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Solutions", href: "/ehs-ai" },
              { label: "Computer Vision" },
            ]}
          />

          <div className="mt-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2d3340] bg-[#12161f] text-neutral-300 text-xs font-mono uppercase tracking-wider mb-6">
                <span className="w-2 h-2 bg-safeglobal shrink-0" />
                <span>SYSTEM SPECIFICATION : VISION-AI-OS</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[1.08] text-white">
                Industrial <br />
                <span className="text-safeglobal font-mono">Computer Vision</span> <br />
                Safety Engine
              </h1>

              <p className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl font-normal">
                Convert your existing facility CCTV and IP cameras into an active, sub-second hazard mitigation engine. Safeglobal processes multi-stream video on localized edge appliances with zero latency and 100% data privacy.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-safeglobal hover:bg-safeglobal-dark text-white rounded-none border border-safeglobal px-8 py-3 text-xs font-mono font-semibold uppercase tracking-wider shadow-none"
                >
                  <Link href="/contact">
                    Request Camera Audit
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="border-[#2d3340] bg-[#12161f] text-neutral-300 hover:text-white hover:bg-[#1a202c] rounded-none px-6 py-3 text-xs font-mono uppercase tracking-wider"
                >
                  <Link href="#architecture">
                    Technical Specifications
                  </Link>
                </Button>
              </div>

              {/* Quick Telemetry KPI Badges */}
              <div className="mt-10 pt-6 border-t border-[#222730] grid grid-cols-3 gap-2 sm:gap-4">
                <div>
                  <p className="text-xl sm:text-3xl font-mono font-bold text-white">18<span className="text-safeglobal text-base sm:text-lg">ms</span></p>
                  <p className="text-[10px] sm:text-[11px] font-mono text-neutral-400 uppercase mt-0.5">Edge Inference</p>
                </div>
                <div>
                  <p className="text-xl sm:text-3xl font-mono font-bold text-white">99.6<span className="text-safeglobal text-base sm:text-lg">%</span></p>
                  <p className="text-[10px] sm:text-[11px] font-mono text-neutral-400 uppercase mt-0.5">Precision mAP</p>
                </div>
                <div>
                  <p className="text-xl sm:text-3xl font-mono font-bold text-white">100<span className="text-safeglobal text-base sm:text-lg">%</span></p>
                  <p className="text-[10px] sm:text-[11px] font-mono text-neutral-400 uppercase mt-0.5">Hardware Agnostic</p>
                </div>
              </div>
            </div>

            {/* Industrial Viewport: Live Detection Feed */}
            <div className="lg:col-span-6 border border-[#222730] bg-[#0e1117] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2.5 mb-2 border-b border-[#222730] text-[10px] sm:text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-neutral-200 font-semibold uppercase truncate">LIVE_OPTICAL_FEED // REFINERY_BAY_04</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-neutral-500 shrink-0">1080p @ 30fps</span>
              </div>

              <div className="relative aspect-[4/3] w-full border border-[#222730] bg-[#07090d] overflow-hidden">
                <img
                  src="/images/ppe_detection_oil_gas.png"
                  alt="AI Computer Vision PPE Detection in Oil and Gas Facility"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10]/80 via-transparent to-transparent pointer-events-none" />

                {/* Technical HUD Overlay Watermark */}
                <div className="hidden sm:block absolute top-3 left-3 px-2 py-1 bg-[#0a0c10]/85 border border-[#222730] font-mono text-[10px] text-neutral-300">
                  <span>DETECTED OBJECTS: 3 WORKERS [ALL COMPLIANT]</span>
                </div>
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2 py-1 bg-emerald-950/80 border border-emerald-700/60 font-mono text-[9px] sm:text-[10px] text-emerald-400">
                  <span>SAFETY INTERLOCK: NORMAL</span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex flex-wrap justify-between items-center gap-1 text-[9px] sm:text-[10px] font-mono text-neutral-400 px-2 py-1 bg-[#0a0c10]/90 border border-[#222730]">
                  <span>LATENCY: 14.8ms</span>
                  <span className="hidden sm:inline">TENSORRT_MODEL: YOLOv10-X-FP16</span>
                  <span>11:24:08 UTC</span>
                </div>
              </div>

              <div className="mt-2.5 px-2 flex flex-wrap justify-between items-center gap-1 text-[10px] sm:text-[11px] font-mono text-neutral-400">
                <span>STATUS: ACTIVE STREAM</span>
                <span className="text-neutral-200">DE-IDENTIFICATION: ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Feature Deep Dive 1: Multi-Camera Dashboard ────────────────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Image Viewport */}
            <div className="lg:col-span-7 border border-[#222730] bg-[#0e1117] p-3 order-2 lg:order-1">
              <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-[#222730] text-xs font-mono text-neutral-400">
                <span className="text-neutral-200 font-semibold uppercase">SYSTEM_OVERVIEW: MULTI_CAMERA_ARRAY</span>
                <span className="text-[11px] text-neutral-500">4 CHANNELS CONCURRENT</span>
              </div>

              <div className="relative aspect-[16/10] w-full border border-[#222730] bg-[#07090d] overflow-hidden">
                <img
                  src="/images/ai-ppe-dashboard.png"
                  alt="Site Watch Multi-Camera AI Safety Dashboard"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-2.5 px-2 flex justify-between items-center text-[11px] font-mono text-neutral-400">
                <span>FIGURE 1.1 — CENTRAL MONITORING CONSOLE</span>
                <span className="text-safeglobal font-semibold">97.4% SITE COMPLIANCE</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2d3340] bg-[#12161f] text-[11px] font-mono text-safeglobal uppercase tracking-wider mb-4">
                <span>MODULE 01 // PPE & GEOFENCE</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-4">
                Real-Time Multi-Stream PPE Tracking & Zone Exclusion
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal mb-6">
                Automated multi-camera surveillance continuously monitors personnel across high-risk zones, active crane swings, and heavy equipment corridors without operator fatigue.
              </p>

              <div className="space-y-3 font-mono text-xs border-t border-[#222730] pt-4">
                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">AUTOMATED GEAR VERIFICATION</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Identifies missing hard hats, eye protection, high-visibility clothing, and harness tie-offs in under 20 milliseconds.
                  </p>
                </div>

                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">VIRTUAL TRIPWIRES & MACHINE HALT</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Draw arbitrary 3D polygonal hazard boundaries that trigger automated PLC machinery cutoffs when breached.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Feature Deep Dive 2: Biomechanical Heatmaps ────────────────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Content Details */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2d3340] bg-[#12161f] text-[11px] font-mono text-safeglobal uppercase tracking-wider mb-4">
                <span>MODULE 02 // BIOMECHANICS & HEATMAPS</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-4">
                Ergonomic Risk Scoring & Spatial Workflow Heatmaps
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal mb-6">
                Prevent cumulative musculoskeletal disorders (MSDs) through continuous 24-point markerless skeletal estimation, automatically computing RULA and REBA risk scores across all assembly operations.
              </p>

              <div className="space-y-3 font-mono text-xs border-t border-[#222730] pt-4">
                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">OBJECTIVE RULA / REBA SCORING</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Replaces sample-based ergonomics surveys with 100% continuous joint angle tracking and awkward posture flags.
                  </p>
                </div>

                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">FLOOR CONGESTION & BOTTLENECK OPTIMIZATION</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Aggregates floor traffic dwell times to identify high-density transit bottlenecks and unsafe material handling pathways.
                  </p>
                </div>
              </div>
            </div>

            {/* Image Viewport */}
            <div className="lg:col-span-7 border border-[#222730] bg-[#0e1117] p-3">
              <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-[#222730] text-xs font-mono text-neutral-400">
                <span className="text-neutral-200 font-semibold uppercase">HEATMAP_ANALYTICS: ASSEMBLY_LINE_A</span>
                <span className="text-[11px] text-neutral-500">SPATIAL OCCUPANCY MATRIX</span>
              </div>

              <div className="relative aspect-[16/10] w-full border border-[#222730] bg-[#07090d] overflow-hidden">
                <img
                  src="/images/ai-heatmaps-analytics.png"
                  alt="Ergonomics and Heatmap Analytics Dashboard"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-2.5 px-2 flex justify-between items-center text-[11px] font-mono text-neutral-400">
                <span>FIGURE 2.1 — WORKSTATION OCCUPANCY & STRAIN DENSITY</span>
                <span className="text-emerald-400 font-semibold">+30.3% EFFICIENCY GAIN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Feature Deep Dive 3: Vehicle Telemetry & Collisions ────────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Image Viewport */}
            <div className="lg:col-span-7 border border-[#222730] bg-[#0e1117] p-3 order-2 lg:order-1">
              <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-[#222730] text-xs font-mono text-neutral-400">
                <span className="text-neutral-200 font-semibold uppercase">WAREHOUSE_TELEMETRY: FLEET_COLLISION_RADAR</span>
                <span className="text-[11px] text-neutral-500">LIVE AISLE CONFLICT TRACKING</span>
              </div>

              <div className="relative aspect-[16/10] w-full border border-[#222730] bg-[#07090d] overflow-hidden">
                <img
                  src="/images/ai-vehicle-tracking.png"
                  alt="Vehicle and Forklift Collision Avoidance Dashboard"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-2.5 px-2 flex justify-between items-center text-[11px] font-mono text-neutral-400">
                <span>FIGURE 3.1 — PREDICTIVE TRAJECTORY CONFLICT CONE</span>
                <span className="text-safeglobal font-semibold">3 NEAR MISSES MITIGATED/HR</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2d3340] bg-[#12161f] text-[11px] font-mono text-safeglobal uppercase tracking-wider mb-4">
                <span>MODULE 03 // VEHICLE TELEMETRY</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-4">
                Forklift & AGV Trajectory Modeling & Blind-Spot Warning
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal mb-6">
                Warehouse vehicles account for over 35% of fatal industrial impacts. Safeglobal extrapolates 2.5-second forward velocity vectors to warn pedestrians and dispatch speed-reduction signals.
              </p>

              <div className="space-y-3 font-mono text-xs border-t border-[#222730] pt-4">
                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">PREDICTIVE CONFLICT RADAR</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Computes intersecting movement cones between mobile machinery and blind-spot pedestrian crosswalks.
                  </p>
                </div>

                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">DYNAMIC SPEED ENFORCEMENT</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Pixel-calibrated spatial speed monitoring with automated beacon strobe warnings whenever limits are exceeded.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Vision Engines Matrix ─────────────────────────────────────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-[#222730]">
            <div>
              <p className="text-xs font-mono text-safeglobal uppercase tracking-widest">DETECTION MODULES</p>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mt-1">
                Core Vision Engines
              </h2>
            </div>
            <p className="text-xs font-mono text-neutral-400 mt-2 md:mt-0">
              6 SPECIALIZED AI MODELS / RUNNING SIMULTANEOUSLY PER STREAM
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visionEngines.map((engine) => (
              <div
                key={engine.code}
                className="border border-[#222730] bg-[#0e1117] hover:border-safeglobal/60 transition-colors duration-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#222730]">
                    <span className="text-xs font-mono font-bold text-safeglobal">{engine.code}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 border border-[#2d3340] bg-[#161a22] text-neutral-300 uppercase">
                      {engine.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold uppercase tracking-wide text-white mb-2">
                    {engine.title}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed font-normal mb-6">
                    {engine.description}
                  </p>

                  <div className="space-y-2 border-t border-[#1a1f29] pt-4 font-mono text-xs">
                    {engine.specs.map((spec, i) => (
                      <div key={i} className="flex justify-between items-start text-[11px]">
                        <span className="text-neutral-400">{spec.label}:</span>
                        <span className="text-neutral-200 text-right ml-2 font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#222730] text-[11px] font-mono text-neutral-400">
                  <span className="text-safeglobal font-bold">NOTE: </span>
                  {engine.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Technical Architecture & Edge Pipeline ────────────────────────── */}
      <section id="architecture" className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 pb-4 border-b border-[#222730]">
            <p className="text-xs font-mono text-safeglobal uppercase tracking-widest">INFRASTRUCTURE BLUEPRINT</p>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mt-1">
              Edge Pipeline & Hardware Agnostic Topology
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Step 1: Ingestion */}
            <div className="border border-[#222730] bg-[#0e1117] p-6">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#222730]">
                <Camera className="w-4 h-4 text-safeglobal" />
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">01. INGESTION TIER</h3>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                Connects directly to your existing CCTV / NVR infrastructure over IP. No proprietary camera hardware required.
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-neutral-400">
                <li>• ONVIF Profile S/G/T protocol discovery</li>
                <li>• Native RTSP & WebRTC multi-casting</li>
                <li>• 4K, 1080p, 720p adaptive bitstream scaling</li>
                <li>• Zero modification to physical wiring</li>
              </ul>
            </div>

            {/* Step 2: Edge Inference */}
            <div className="border border-[#222730] bg-[#0e1117] p-6">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#222730]">
                <Server className="w-4 h-4 text-safeglobal" />
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">02. EDGE INFERENCE</h3>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                Raw video feeds never leave your local network. Real-time inference runs on compact on-premise edge appliances.
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-neutral-400">
                <li>• NVIDIA TensorRT FP16/INT8 accelerated pipeline</li>
                <li>• 16 to 128 streams per 2U edge server rack</li>
                <li>• 100% on-premise local facial de-identification</li>
                <li>• Local ring-buffer video retention</li>
              </ul>
            </div>

            {/* Step 3: Trigger & Relay */}
            <div className="border border-[#222730] bg-[#0e1117] p-6">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#222730]">
                <Radio className="w-4 h-4 text-safeglobal" />
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">03. ACTUATION & INTEGRATION</h3>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                Instant multi-channel actuation. From physical PLC machine interlocks to central EHS dashboard dispatch.
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-neutral-400">
                <li>• Sub-second relay triggers (lights, sirens, turnstiles)</li>
                <li>• Modbus & OPC-UA PLC industrial integration</li>
                <li>• Automatic incident packet logging into SAP EHS</li>
                <li>• Mobile alert dispatch with visual snapshot evidence</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Technical Specifications Table ────────────────────────────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 pb-4 border-b border-[#222730]">
            <p className="text-xs font-mono text-safeglobal uppercase tracking-widest">SYSTEM ARCHITECTURE</p>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mt-1">
              Engineering Specifications
            </h2>
          </div>

          <div className="border border-[#222730] bg-[#0e1117] overflow-hidden">
            <div className="divide-y divide-[#222730]">
              {techSpecs.map((spec, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-12 p-4 text-xs font-mono">
                  <div className="md:col-span-4 text-neutral-400 font-semibold uppercase">
                    {spec.parameter}
                  </div>
                  <div className="md:col-span-8 text-neutral-200 mt-1 md:mt-0">
                    {spec.specification}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Call to Action / Assessment ──────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-[#222730] bg-[#0e1117] p-8 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2d3340] bg-[#12161f] text-xs font-mono text-safeglobal uppercase tracking-wider mb-4">
                  <span>FACILITY READINESS AUDIT</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white">
                  Assess Your Camera Infrastructure
                </h2>
                <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
                  Our computer vision engineers will audit your existing camera topology, network bandwidth, and high-risk operational zones to provide a precise hardware sizing spec and 48-hour pilot roadmap.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                <Button
                  size="lg"
                  asChild
                  className="bg-safeglobal hover:bg-safeglobal-dark text-white rounded-none border border-safeglobal px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-center"
                >
                  <Link href="/contact">
                    Schedule Engineering Audit
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="border-[#2d3340] bg-[#12161f] text-neutral-300 hover:text-white hover:bg-[#1a202c] rounded-none px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-center"
                >
                  <Link href="/ehs-ai">
                    Explore EHS Solutions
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
