import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Breadcrumb from "@/components/safe-global/Breadcrumb";
import {
  ArrowRight,
  Cpu,
  Server,
  Radio,
  Sliders,
  AlertTriangle,
  Activity,
  Layers,
  Shield,
  CheckCircle2,
  Zap,
  Gauge,
  Wifi,
  Database,
  Flame,
  HardHat,
  Pickaxe,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IoT Safety Integration — Safeglobal | IIoT Sensor Fusion & Edge Gateway",
  description:
    "Industrial IoT safety platform unifying 1000+ sensor types, connected worker wearables, and SCADA/PLC hardware interlocks. Sub-35ms edge response and automated SAP maintenance triggers.",
  openGraph: {
    title: "IoT Safety Integration — Safeglobal | IIoT Sensor Fusion & Edge Gateway",
    description:
      "Unify 1,000+ sensor types, connected worker wearables, and SCADA/PLC hardware interlocks into a single real-time monitoring ecosystem.",
  },
};

// ─── Streamlined Sensor Domains (Clean & Scannable) ──────────────────────────
const sensorDomains = [
  {
    code: "01",
    tag: "ATMOSPHERIC",
    title: "Multi-Gas & Toxic Vapors",
    description:
      "Continuous optical and PID monitoring for combustible LEL, toxic H2S, CO, and VOCs with auto-ventilation damper triggers.",
    icon: Flame,
    tags: ["ATEX Zone 0/1", "Sub-Second Alert", "PID / Electrochemical"],
  },
  {
    code: "02",
    tag: "MACHINERY",
    title: "Vibration & Acoustic Telemetry",
    description:
      "Triaxial accelerometers and ultrasonic acoustic arrays detecting bearing wear and pressurized line leaks weeks before failure.",
    icon: Activity,
    tags: ["ISO 10816 Standard", "Auto SAP Work Orders", "10 Hz – 20 kHz"],
  },
  {
    code: "03",
    tag: "WORKFORCE",
    title: "Connected Worker Wearables",
    description:
      "Ruggedized helmet clips and safety tags with impact detection, man-down alerts, heat stress telemetry, and indoor UWB positioning.",
    icon: HardHat,
    tags: ["Man-Down SOS", "Heat Strain Index", "Sub-Meter UWB"],
  },
  {
    code: "04",
    tag: "CLEANROOM",
    title: "Differential Air & Particulates",
    description:
      "Continuous micro-climate sensors tracking differential pressure (±1 Pa) and airborne particle density (0.3µm - 10µm).",
    icon: Gauge,
    tags: ["ISO 14644-1", "FDA 21 CFR Part 11", "Differential ±1 Pa"],
  },
  {
    code: "05",
    tag: "CONTROL",
    title: "PLC & SCADA Interlocks",
    description:
      "Deterministic hardware communication tripping physical safety relays and halting robotic machinery in under 35ms.",
    icon: Zap,
    tags: ["Siemens S7 & AB", "Modbus TCP / OPC-UA", "SIL-2 / SIL-3"],
  },
  {
    code: "06",
    tag: "GEOTECHNICAL",
    title: "Structural & Ground Telemetry",
    description:
      "High-precision tiltmeters, crack meters, and micro-seismic sensors for deep mining perimeters and heavy storage racks.",
    icon: Pickaxe,
    tags: ["LoRaWAN Mesh", "0.001° Tilt Precision", "P-Wave Seismic"],
  },
];

// ─── Streamlined 3-Tier Pipeline ─────────────────────────────────────────────
const pipelineTiers = [
  {
    step: "01. INGESTION",
    title: "Universal Sensor Ingestion",
    description:
      "Connects to 1,000+ sensor types across LoRaWAN, WirelessHART, Modbus TCP/RTU, and MQTT with local ring-buffer caching.",
    icon: Wifi,
  },
  {
    step: "02. INTERLOCK",
    title: "Edge Safety Interlocks",
    description:
      "Deterministic sub-35ms hardware logic writes directly to Siemens and Allen-Bradley PLCs to actuate sirens, strobes, and e-stops.",
    icon: Cpu,
  },
  {
    step: "03. ENTERPRISE",
    title: "SAP & Cloud ERP Sync",
    description:
      "Threshold anomalies automatically trigger preventive maintenance work orders in SAP PM/EAM and populate incident logs in EHS.",
    icon: Database,
  },
];

// ─── Technical Specifications Table ──────────────────────────────────────────
const techSpecs = [
  { parameter: "Supported Sensor Types", specification: "1,000+ industrial sensors (Gas, Temp, Vibration, Acoustics, Pressure, Wearables)" },
  { parameter: "Fieldbus & Wireless", specification: "Modbus TCP/RTU, OPC-UA, Profinet, LoRaWAN, WirelessHART, MQTT Sparkplug B, BLE 5.3" },
  { parameter: "Edge Relay Latency", specification: "< 35ms deterministic execution from threshold breach to PLC hardware cutoff" },
  { parameter: "Throughput & Ingestion", specification: "10,000+ data points per second per gateway node (< 5 Kbps compressed payload)" },
  { parameter: "Hazardous Classification", specification: "ATEX Zone 0/1/2, IECEx, Class I Division 1/2 Groups A, B, C, D" },
  { parameter: "Enterprise Integration", specification: "Native bi-directional OData/REST sync with SAP S/4HANA (PM, EAM, EHS) & Safeglobal ERP" },
];

export default function IoTSafetyIntegrationPage() {
  return (
    <div className="min-h-screen bg-[#0a0c10] text-neutral-100 pb-20 selection:bg-safeglobal selection:text-white">
      {/* ─── Hero Section ──────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Solutions", href: "/ehs-ai" },
              { label: "IoT Safety Integration" },
            ]}
          />

          <div className="mt-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2d3340] bg-[#12161f] text-neutral-300 text-xs font-mono uppercase tracking-wider mb-6">
                <span className="w-2 h-2 bg-amber-500 shrink-0" />
                <span>INDUSTRIAL AUTOMATION // SENSOR NETWORKS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
                IoT Safety Integration &amp; <br />
                <span className="text-amber-400 font-light">Connected Worker Infrastructure</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl font-normal">
                Connect over 1,000+ sensor types, wearable telemetry, and industrial PLC controls into a unified real-time monitoring ecosystem with deterministic sub-35ms emergency interlocks.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-safeglobal hover:bg-safeglobal-dark text-white rounded-none border border-safeglobal px-8 py-3 text-xs font-mono font-semibold uppercase tracking-wider shadow-none"
                >
                  <Link href="/contact">
                    Request IoT Audit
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
                  <p className="text-xl sm:text-3xl font-mono font-bold text-white">1,000<span className="text-amber-400 text-base sm:text-lg">+</span></p>
                  <p className="text-[10px] sm:text-[11px] font-mono text-neutral-400 uppercase mt-0.5">Supported Sensors</p>
                </div>
                <div>
                  <p className="text-xl sm:text-3xl font-mono font-bold text-white">&lt; 35<span className="text-amber-400 text-base sm:text-lg">ms</span></p>
                  <p className="text-[10px] sm:text-[11px] font-mono text-neutral-400 uppercase mt-0.5">Edge Latency</p>
                </div>
                <div>
                  <p className="text-xl sm:text-3xl font-mono font-bold text-white">10K<span className="text-amber-400 text-base sm:text-lg">/s</span></p>
                  <p className="text-[10px] sm:text-[11px] font-mono text-neutral-400 uppercase mt-0.5">Ingestion Rate</p>
                </div>
              </div>
            </div>

            {/* Industrial Viewport: Live IoT Fleet & Gateway HUD */}
            <div className="lg:col-span-6 border border-[#222730] bg-[#0e1117] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2.5 mb-2 border-b border-[#222730] text-[10px] sm:text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-neutral-200 font-semibold uppercase truncate">IIOT_GATEWAY // NODE_CLUSTER_07</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-neutral-500 shrink-0">10,480 PTS/SEC</span>
              </div>

              <div className="relative aspect-[4/3] w-full border border-[#222730] bg-[#07090d] overflow-hidden">
                <img
                  src="/images/iot_fleet_smart_containers.png"
                  alt="Global Logistics and Industrial IoT Fleet Tracking Hub"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10]/85 via-transparent to-transparent pointer-events-none" />

                {/* Technical HUD Overlay Watermarks */}
                <div className="hidden sm:block absolute top-3 left-3 px-2 py-1 bg-[#0a0c10]/90 border border-[#222730] font-mono text-[10px] text-neutral-300">
                  <span>MULTI-SITE TELEMETRY VIEW</span>
                </div>
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2 py-1 bg-emerald-950/85 border border-emerald-700/60 font-mono text-[9px] sm:text-[10px] text-emerald-400">
                  <span>PLC_INTERLOCK: ARMED</span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex flex-wrap justify-between items-center gap-1 text-[9px] sm:text-[10px] font-mono text-neutral-400 px-2 py-1 bg-[#0a0c10]/90 border border-[#222730]">
                  <span>LATENCY: 18.4ms</span>
                  <span className="hidden sm:inline">MQTT / OPC-UA / MODBUS</span>
                  <span>STATUS: 99.99%</span>
                </div>
              </div>

              <div className="mt-2.5 px-2 flex flex-wrap justify-between items-center gap-1 text-[10px] sm:text-[11px] font-mono text-neutral-400">
                <span>GATEWAY: OPERATIONAL</span>
                <span className="text-neutral-200">PREDICTIVE CALIBRATION: ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Feature Deep Dive: Connected Process Piping ───────────────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Real Industrial Hardware Photography Viewport */}
            <div className="lg:col-span-7 border border-[#222730] bg-[#0e1117] p-3 order-2 lg:order-1">
              <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-[#222730] text-xs font-mono text-neutral-400">
                <span className="text-neutral-200 font-semibold uppercase">PHYSICAL_INFRASTRUCTURE: SENSOR_GRID</span>
                <span className="text-[11px] text-neutral-500">ACOUSTIC & PRESSURE SCAN</span>
              </div>

              <div className="relative aspect-[16/10] w-full border border-[#222730] bg-[#07090d] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80&crop=entropy"
                  alt="Industrial piping and connected sensor telemetry inside a processing facility"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-2.5 px-2 flex justify-between items-center text-[11px] font-mono text-neutral-400">
                <span>FIGURE 1.1 — CONNECTED INDUSTRIAL TELEMETRY</span>
                <span className="text-amber-500 font-semibold">ZERO DATA LOSS</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2d3340] bg-[#12161f] text-[11px] font-mono text-amber-500 uppercase tracking-wider mb-4">
                <span>MODULE 01 // SENSOR HUB</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-4">
                Universal Protocol Normalization at the Edge
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal mb-6">
                Eliminate proprietary sensor silos. Safeglobal normalizes incoming data packets across 50+ hardware manufacturers into a unified telemetry pipeline with zero cloud bandwidth bottleneck.
              </p>

              <div className="space-y-3 font-mono text-xs border-t border-[#222730] pt-4">
                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">PROTOCOL AGNOSTIC</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Ingests Modbus TCP, OPC-UA, LoRaWAN, WirelessHART, and MQTT into structured JSON/Protobuf streams.
                  </p>
                </div>

                <div className="p-3 border border-[#222730] bg-[#12161f]">
                  <p className="font-bold text-neutral-100 uppercase">PREDICTIVE CALIBRATION</p>
                  <p className="text-neutral-400 mt-1 font-sans text-xs">
                    Predicts electrochemical gas sensor drift 14 days before failure, reducing false alarms by 90%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Streamlined Sensor Domains (Clean, Airy & Scannable) ──────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-[#222730]">
            <div>
              <p className="text-xs font-mono text-amber-500 uppercase tracking-widest">SUPPORTED HARDWARE</p>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mt-1">
                Sensor Ingestion Categories
              </h2>
            </div>
            <p className="text-xs font-mono text-neutral-400 mt-2 md:mt-0">
              6 CORE TELEMETRY DOMAINS
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sensorDomains.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.code}
                  className="border border-[#222730] bg-[#0e1117] hover:border-amber-500/60 transition-colors duration-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#222730]">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-amber-500" />
                        <span className="text-xs font-mono font-bold text-neutral-200">{domain.tag}</span>
                      </div>
                      <span className="text-xs font-mono text-neutral-500 font-semibold">{domain.code}</span>
                    </div>

                    <h3 className="text-base font-bold uppercase tracking-wide text-white mb-2">
                      {domain.title}
                    </h3>

                    <p className="text-xs text-neutral-300 leading-relaxed font-normal">
                      {domain.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1a1f29] flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {domain.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 border border-[#2d3340] bg-[#12161f] text-neutral-300 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 3-Tier IIoT Pipeline Architecture ─────────────────────────────── */}
      <section id="architecture" className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 pb-4 border-b border-[#222730]">
            <p className="text-xs font-mono text-amber-500 uppercase tracking-widest">SYSTEM BLUEPRINT</p>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mt-1">
              Deterministic Edge-to-Enterprise Pipeline
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {pipelineTiers.map((tier) => {
              const Icon = tier.icon;
              return (
                <div key={tier.step} className="border border-[#222730] bg-[#0e1117] p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#222730]">
                      <Icon className="w-4 h-4 text-amber-500" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">{tier.step}</h3>
                    </div>
                    <h4 className="text-base font-bold uppercase text-neutral-100 mb-2">{tier.title}</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Engineering Specifications Table ──────────────────────────────── */}
      <section className="py-16 lg:py-24 border-b border-[#222730]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 pb-4 border-b border-[#222730]">
            <p className="text-xs font-mono text-amber-500 uppercase tracking-widest">TECHNICAL SPECIFICATIONS</p>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mt-1">
              Engineering Architecture Matrix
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
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2d3340] bg-[#161a22] text-xs font-mono text-amber-500 uppercase tracking-wider mb-4">
                  <span>SENSOR READINESS AUDIT</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white">
                  Audit Your Facility's IoT Infrastructure
                </h2>
                <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
                  Our industrial automation engineers will evaluate your fieldbus protocols, sensor distribution, PLC interlock readiness, and network topology to deliver an integration blueprint.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                <Button
                  size="lg"
                  asChild
                  className="bg-safeglobal hover:bg-safeglobal-dark text-white rounded-none border border-safeglobal px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-center"
                >
                  <Link href="/contact">
                    Schedule Technical Audit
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
