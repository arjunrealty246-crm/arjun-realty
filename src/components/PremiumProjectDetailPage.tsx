"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  Shield,
  CalendarCheck,
  MessageCircle,
  Phone,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Ruler,
  Building2,
  BadgeCheck,
  Banknote,
  Send,
  Star,
  Home,
  Lock,
  Waves,
  Dumbbell,
  Trees,
  Droplets,
  Zap,
  Footprints,
  Bike,
  CircleDot,
  Landmark,
  User,
  Mail,
  FileText,
  Navigation,
  CalendarDays,
} from "lucide-react";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import BrochureDownload from "./BrochureDownload";
import SiteVisitModal from "./SiteVisitModal";
import DocumentAccessGate, {
  DocumentAccessProvider,
  useDocumentAccess,
} from "./DocumentAccessGate";
import HeroVideoBackground from "./HeroVideoBackground";
import ProjectVideo from "./ProjectVideo";
import ShowcaseMediaGallery from "./showcase/ShowcaseMediaGallery";
import PhasesShowcase from "./showcase/PhasesShowcase";
import DocumentCentre from "./showcase/DocumentCentre";
import DevelopmentTimeline from "./showcase/DevelopmentTimeline";
import DevelopmentUpdatesSection from "./showcase/DevelopmentUpdatesSection";
import ProjectLayoutSection from "./showcase/ProjectLayoutSection";
import ProjectFactsSection from "./showcase/ProjectFactsSection";
import ProjectContentSections from "./showcase/ProjectContentSections";
import FinalCTASection from "./showcase/FinalCTASection";
import StickyCTABar from "./showcase/StickyCTABar";
import type { Project } from "@/data/projects";
import type { Insight } from "@/data/insights";
import { getBuilderById } from "@/data/builders";
import siteConfig from "@/config/site";
import { submitLead } from "@/lib/lead-client";
import { trackEvent } from "@/lib/analytics";
import { getProjectHref } from "@/lib/project-links";
import { useLocale } from "@/i18n/LocaleContext";
import { getProjectLabels } from "@/i18n/project-labels";

const budgetLabels: Record<string, string> = {
  "under-50": "Under ₹50 Lakh",
  "50-1cr": "₹50 Lakh – ₹1 Crore",
  "1-2cr": "₹1 Crore – ₹2 Crore",
  "2-5cr": "₹2 Crore – ₹5 Crore",
  "above-5cr": "Above ₹5 Crore",
};

const toEmbedUrl = (src: string): string | null => {
  const s = src.trim();
  if (!s) return null;
  const yt = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([A-Za-z0-9_-]{6,16})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const vimeo = s.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  if (/^https?:\/\//.test(s) && /player\.vimeo\.com|youtube\.com\/embed/.test(s)) return s;
  return null;
};

const getLocationShortName = (location?: string): string => {
  const first = (location ?? "").split(",")[0].trim();
  return first.replace(/^(Near |Close to )/, "").trim();
};

const amenityIconMap: Record<string, React.ReactNode> = {
  clubhouse: <Landmark className="h-5 w-5" />,
  pool: <Waves className="h-5 w-5" />,
  gym: <Dumbbell className="h-5 w-5" />,
  security: <Lock className="h-5 w-5" />,
  cctv: <Lock className="h-5 w-5" />,
  park: <Trees className="h-5 w-5" />,
  garden: <Trees className="h-5 w-5" />,
  landscap: <Trees className="h-5 w-5" />,
  water: <Droplets className="h-5 w-5" />,
  drainage: <Droplets className="h-5 w-5" />,
  rainwater: <Droplets className="h-5 w-5" />,
  electric: <Zap className="h-5 w-5" />,
  led: <Zap className="h-5 w-5" />,
  solar: <Zap className="h-5 w-5" />,
  jogging: <Footprints className="h-5 w-5" />,
  walking: <Footprints className="h-5 w-5" />,
  cycling: <Bike className="h-5 w-5" />,
  cricket: <CircleDot className="h-5 w-5" />,
  sports: <CircleDot className="h-5 w-5" />,
  "క్లబ్హౌస్": <Landmark className="h-5 w-5" />,
  "क्लबहाउस": <Landmark className="h-5 w-5" />,
  "పూల్": <Waves className="h-5 w-5" />,
  "पूल": <Waves className="h-5 w-5" />,
  "జిమ్": <Dumbbell className="h-5 w-5" />,
  "जिम": <Dumbbell className="h-5 w-5" />,
  "భద్రత": <Lock className="h-5 w-5" />,
  "सुरक्षा": <Lock className="h-5 w-5" />,
  "నిఘా": <Lock className="h-5 w-5" />,
  "निगरानी": <Lock className="h-5 w-5" />,
  "పార్క్": <Trees className="h-5 w-5" />,
  "पार्क": <Trees className="h-5 w-5" />,
  "ఉద్యాన": <Trees className="h-5 w-5" />,
  "बगीचा": <Trees className="h-5 w-5" />,
  "నీటి": <Droplets className="h-5 w-5" />,
  "నీరు": <Droplets className="h-5 w-5" />,
  "जल": <Droplets className="h-5 w-5" />,
  "पानी": <Droplets className="h-5 w-5" />,
  "డ్రైనేజీ": <Droplets className="h-5 w-5" />,
  "निकासी": <Droplets className="h-5 w-5" />,
  "వర్షపు": <Droplets className="h-5 w-5" />,
  "वर्षा": <Droplets className="h-5 w-5" />,
  "విద్యుత్": <Zap className="h-5 w-5" />,
  "बिजली": <Zap className="h-5 w-5" />,
  "దీప": <Zap className="h-5 w-5" />,
  "लाइट": <Zap className="h-5 w-5" />,
  "సోలార్": <Zap className="h-5 w-5" />,
  "सौर": <Zap className="h-5 w-5" />,
  "జాగింగ్": <Footprints className="h-5 w-5" />,
  "जॉगिंग": <Footprints className="h-5 w-5" />,
  "వాకింగ్": <Footprints className="h-5 w-5" />,
  "वॉकिंग": <Footprints className="h-5 w-5" />,
  "నడక": <Footprints className="h-5 w-5" />,
  "चलने": <Footprints className="h-5 w-5" />,
  "సైక్లింగ్": <Bike className="h-5 w-5" />,
  "साइक्लिंग": <Bike className="h-5 w-5" />,
  "క్రీడ": <CircleDot className="h-5 w-5" />,
  "खेल": <CircleDot className="h-5 w-5" />,
  "బాస్కెట్": <CircleDot className="h-5 w-5" />,
  "बास्केट": <CircleDot className="h-5 w-5" />,
  "బ్యాడ్మింటన్": <CircleDot className="h-5 w-5" />,
  "बैडमिंटन": <CircleDot className="h-5 w-5" />,
  "పికిల్": <CircleDot className="h-5 w-5" />,
  "पिकल": <CircleDot className="h-5 w-5" />,
  "గుడి": <Landmark className="h-5 w-5" />,
  "मंदिर": <Landmark className="h-5 w-5" />,
};

function getAmenityIcon(name: string): React.ReactNode {
  const lower = name.toLowerCase();
  for (const [key, icon] of Object.entries(amenityIconMap)) {
    if (lower.includes(key)) return icon;
  }
  return <CheckCircle className="h-5 w-5 text-emerald-400/70" />;
}

export default function PremiumProjectDetailPage({
  project,
  relatedProjects,
  relatedInsights = [],
  testimonials = [],
}: {
  project: Project;
  relatedProjects: Project[];
  relatedInsights?: Insight[];
  testimonials?: { name: string; role?: string; location?: string; text: string; rating?: number; image?: string }[];
}) {
  const { locale: currentLocale } = useLocale();
  const t = getProjectLabels(currentLocale);
  const isEnglish = currentLocale === "en";
  const [siteVisitOpen, setSiteVisitOpen] = useState(false);
  const [amenitiesExpanded, setAmenitiesExpanded] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const { request: documentRequest, requestDocument, closeDocumentAccess } =
    useDocumentAccess(project.name);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    budget: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);

  const visibleAmenities = amenitiesExpanded
    ? project.amenities
    : project.amenities.slice(0, 8);

  // `usps` and `investmentHighlights` are editable in Admin and persisted, but
  // had no public render path. Both are folded into the section they belong to
  // rather than adding new sections: USPs are selling points, so they join the
  // existing Highlights grid; investment highlights join the Why Invest grid.
  // De-duplicated so an item repeated across both fields is not shown twice.
  const highlightItems = Array.from(
    new Set(
      [...project.highlights, ...(project.usps ?? [])]
        .map((item) => (item || "").trim())
        .filter(Boolean)
    )
  );

  const whyInvestItems = Array.from(
    new Set(
      [...project.whyInvest, ...(project.investmentHighlights ?? [])]
        .map((item) => (item || "").trim())
        .filter(Boolean)
    )
  );

  const waMessage = encodeURIComponent(
    `Hi, I'm interested in ${project.name}.\nPlease share more details.`
  );
  const waLink = `${siteConfig.links.wa}?text=${waMessage}`;

  const plotSizeArray = project.plotSizes
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const hasNumericPlotSizes = plotSizeArray.some((s) => !isNaN(parseInt(s)));

  const getDirectionsUrl = (mapsUrl: string, location: string): string => {
    const m = mapsUrl.match(/[?&]q=([^&]+)/);
    const query = m ? decodeURIComponent(m[1]) : location;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formSubmitting) return;
    setFormSubmitting(true);

    void submitLead({
      name: formData.name,
      mobile: formData.phone,
      email: formData.email || undefined,
      project: project.name,
      investmentBudget: formData.budget ? budgetLabels[formData.budget] || formData.budget : undefined,
      message: formData.message || undefined,
      source: "Project Enquiry",
      leadType: "Project Enquiry",
    });

    const msg = encodeURIComponent(
      `Hi, I'm interested in ${project.name}.\n\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}${formData.email ? `\nEmail: ${formData.email}` : ""}${formData.budget ? `\nBudget: ${formData.budget}` : ""}${formData.message ? `\nMessage: ${formData.message}` : ""}`
    );
    trackEvent("enquiry_submit", { event_category: "lead_generation", content_label: `Project Enquiry - ${project.name}` });
    window.open(`${siteConfig.links.wa}?text=${msg}`, "_blank");
    setFormSubmitting(false);
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
    setFormData({ name: "", phone: "", email: "", budget: "", message: "" });
  };

  return (
    <DocumentAccessProvider requestDocument={requestDocument} projectName={project.name}>
      {/* ════════════════════════════════════════════
          SECTION 1 — PREMIUM HERO WITH DRONE VIDEO
      ════════════════════════════════════════════ */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <HeroVideoBackground
            heroVideo={project.heroVideo}
            image={project.image}
          />
          <div className="absolute inset-0 bg-charcoal-dark/55" />
        </div>

        {/* Ambient orbs on top of overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="ambient-orb w-[700px] h-[700px] bg-primary/[0.09] -right-64 -top-64" />
          <div className="ambient-orb w-[500px] h-[500px] bg-gold/[0.04] -left-48 bottom-0" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full pt-24 pb-10 sm:pt-32 sm:pb-14 lg:pt-44 lg:pb-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 mb-6 text-xs">
                <Link
                  href="/"
                  className="flex items-center gap-1 text-white/40 hover:text-primary/60 transition-colors duration-300"
                >
                  <Home className="h-3 w-3" /> {t.breadcrumbHome}
                </Link>
                <span className="text-white/20">/</span>
                <Link
                  href="/projects"
                  className="text-white/40 hover:text-primary/60 transition-colors duration-300"
                >
                  {t.breadcrumbProjects}
                </Link>
                <span className="text-white/20">/</span>
                <span className="text-white/60 truncate max-w-[200px]">{project.name}</span>
              </nav>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/90 text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-lg shadow-primary/25">
                  <Star className="h-3 w-3" /> {project.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-medium text-[11px] font-semibold text-white/75 backdrop-blur-md">
                  <Shield className="h-3 w-3 text-emerald-400" /> {project.approval}
                </span>
                {project.projectArea && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-medium text-[11px] font-semibold text-white/75 backdrop-blur-md">
                    <Building2 className="h-3 w-3 text-primary/70" /> {project.projectArea}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-[clamp(2rem,5.5vw,4.2rem)] font-bold tracking-[-0.03em] leading-[1.06] mb-3 text-white">
                {project.name}
              </h1>
              <p className="text-base sm:text-lg text-white/60 mb-1.5 max-w-3xl">
                {project.tagline || project.projectType}
              </p>
              <p className="flex items-center gap-2 text-sm text-white/70 mb-8">
                <MapPin className="h-4 w-4 text-primary/60 shrink-0" />
                {project.location}
              </p>

              {/* Builder info */}
              {(() => {
                const b = getBuilderById(project.builder);
                const developerName = (b?.name || project.developerName || "").trim();
                return developerName ? (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm text-white/60 mb-6">
                  <p className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary/60 shrink-0" />
                    {t.developedBy} <span className="text-white/80 font-medium">{developerName}</span>
                  </p>
                  {project.marketingPartner && (
                    <p className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-primary/60 shrink-0" />
                      {t.marketingPartner} <span className="text-white/80 font-medium">{project.marketingPartner}</span>
                    </p>
                  )}
                </div>
                ) : null;
              })()}

              {/* Project units */}
              {project.units && project.units.length > 0 && (
                <div className="flex flex-wrap gap-4 mb-8">
                  {project.units.map((unit) => (
                    <div key={unit.type} className="glass-card rounded-xl px-5 py-3">
                      <p className="text-2xl font-bold text-gradient">{unit.count}</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">{unit.type}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Hero action bar */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="#project-overview"
                  className="btn-premium inline-flex items-center gap-2.5 bg-gradient-to-r from-primary to-primary-dark px-7 py-3.5 rounded-full text-[13px] font-semibold text-white glow-primary-strong"
                >
                  <ArrowRight className="h-4 w-4" /> {t.exploreProject}
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cta_click", { event_category: "lead_generation", content_label: `WhatsApp - ${project.name}` })
                  }
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-[13px] font-semibold text-white/80 hover:bg-white/[0.1] hover:border-primary/20 hover:text-primary transition-all duration-300"
                >
                  <MessageCircle className="h-4 w-4" /> {t.enquireNow}
                </a>
                <a
                  href={siteConfig.links.tel}
                  onClick={() =>
                    trackEvent("call_click", { event_category: "lead_generation", content_label: `Call - ${project.name}` })
                  }
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-[13px] font-semibold text-white/80 hover:bg-white/[0.1] hover:border-primary/20 hover:text-primary transition-all duration-300"
                >
                  <Phone className="h-4 w-4" /> {t.callNow}
                </a>
                <BrochureDownload
                  project={project}
                  variant="button"
                  onRequestAccess={(grant) =>
                    requestDocument({ documentName: t.brochureDocumentName, grant })
                  }
                />
                <button
                  onClick={() => {
                    trackEvent("site_visit", { event_category: "lead_generation", content_label: `Site Visit - ${project.name}` });
                    setSiteVisitOpen(true);
                  }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-[13px] font-semibold text-white/80 hover:bg-white/[0.1] hover:border-primary/20 hover:text-primary transition-all duration-300"
                >
                  <CalendarCheck className="h-4 w-4" /> {t.bookSiteVisit}
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 2 — QUICK STATS STRIP
      ════════════════════════════════════════════ */}
      <section className="pb-12 lg:pb-16">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="glass-card-elevated rounded-2xl p-1">
              <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.04]">
                {[
                  {
                    icon: <Banknote className="h-6 w-6 text-primary" />,
                    label: t.startingPrice,
                    value: project.slug === "jb-harmony-woods" ? (
  <span className="inline-flex flex-col items-center">
    <span className="text-xs text-white/50 line-through decoration-red-500 decoration-2">
      ₹27,500
    </span>
    <span className="text-primary">Offer Price: ₹24,999 / Sq. Yd.</span>
  </span>
) : (
  project.startingPrice
),
              
                  },
                  {
                    icon: <Ruler className="h-6 w-6 text-primary" />,
                    label: t.plotSizes,
                    value: plotSizeArray.length > 2
                      ? `${plotSizeArray[0]} – ${plotSizeArray[plotSizeArray.length - 1]}`
                      : project.plotSizes,
                  },
                  {
                    icon: <Building2 className="h-6 w-6 text-primary" />,
                    label: t.projectType,
                    value: isEnglish
                      ? project.projectType.split(" ").slice(0, 3).join(" ")
                      : project.projectType.trim(),
                  },
                  {
                    icon: <BadgeCheck className="h-6 w-6 text-primary" />,
                    label: t.approvals,
                    value: project.approval.split("·")[0].trim(),
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center text-center px-4 py-6 group"
                  >
                    <div className="mb-2.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                      {stat.icon}
                    </div>
                    <p className="text-[9px] text-white/25 uppercase tracking-[0.15em] mb-1">
                      {stat.label}
                    </p>
                    <p className="text-sm font-bold text-white/80">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 2B — FCDA APPROVAL HIGHLIGHT
      ════════════════════════════════════════════ */}
      {project.approval.toLowerCase().includes("fcda") && (
        <section className="pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <div className="glass-card-elevated rounded-2xl p-8 lg:p-12 bg-gradient-to-br from-emerald-500/[0.02] via-primary/[0.02] to-emerald-500/[0.01] border border-emerald-500/10 relative overflow-hidden">
                <div className="ambient-orb w-[400px] h-[400px] bg-emerald-500/[0.03] -right-32 -top-32" />
                <div className="flex flex-col lg:flex-row gap-8 items-start relative z-10">
                  <div className="h-20 w-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <Shield className="h-10 w-10 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <SectionLabel>{t.fcdaLabel}</SectionLabel>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mt-3 mb-4">
                      {t.fcdaHeading(project.name)}
                    </h3>
                    <p className="text-white/45 text-[0.95rem] leading-relaxed max-w-3xl">
                      {t.fcdaBody(project.name)}
                    </p>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {t.fcdaBenefits.map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-center gap-3 glass-card rounded-xl px-4 py-3.5"
                        >
                          <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                          <span className="text-sm text-white/60">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════
          SECTION 3 — PROJECT OVERVIEW + HIGHLIGHTS
      ════════════════════════════════════════════ */}
      <section className="pb-16 lg:pb-20" id="project-overview">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Overview — 3 cols */}
            <ScrollReveal className="lg:col-span-3">
              <SectionLabel as="h2">{t.projectOverview}</SectionLabel>
              <div className="mt-6">
              <p className="text-white/45 text-[0.95rem] leading-[1.85] mb-6">
                {project.description || `${project.name} is a ${project.projectType} located at ${project.location}. With ${project.approval} approvals and a focus on premium infrastructure, this project offers an exceptional opportunity for both investment and future home construction.`}
                {isEnglish && project.slug === "jb-harmony-woods" && (
                  <>
                    {" "}The gated community is positioned in the same corridor as{" "}
                    <Link href="/srisailam-highway-future-city" className="text-primary font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary/60 transition-colors">
                      Future City
                    </Link>
                    {"."}
                  </>
                )}
                {isEnglish && project.slug === "upcoming-srisailam-highway" && (
                  <>
                    {" "}Buyers comparing approved plots that are ready in the same corridor can review{" "}
                    <Link href={getProjectHref("jb-harmony-woods")} className="text-primary font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary/60 transition-colors">
                      JB Harmony Woods
                    </Link>
                    {" — a live 53-acre FCDA approved plotted community near Future City, Thummaloor."}
                  </>
                )}
                {isEnglish && project.slug === "jb-serene-city" && (
                  <>
                    {" "}Looking for a smaller HMDA layout closer to the Kongarakalan–Patancheru industrial belt? Compare{" "}
                    <Link href={getProjectHref("jb-serene-county")} className="text-primary font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary/60 transition-colors">
                      JB Serene County
                    </Link>
                    {" — HMDA approved and TSRERA registered plots near ORR Exit No. 13."}
                    {" "}For wider background on the corridor, our{" "}
                    <Link href="/ibrahimpatnam" className="text-primary font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary/60 transition-colors">
                      Ibrahimpatnam plots guide
                    </Link>
                    {" covers the highway access, institutional neighbours and pricing across this part of South Hyderabad."}
                  </>
                )}
                {isEnglish && project.slug === "jb-serene-county" && (
                  <>
                    {" "}Looking for a larger integrated township closer to Ibrahimpatnam? Compare{" "}
                    <Link href={getProjectHref("jb-serene-city")} className="text-primary font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary/60 transition-colors">
                      JB Serene City
                    </Link>
                    {" — a 660-acre HMDA approved township on the Nagarjuna Sagar Highway."}
                  </>
                )}
              </p>
                {isEnglish && (
                  <p className="text-white/45 text-[0.95rem] leading-[1.85] mb-6">
                    Interested in an <Link href={getProjectHref("shankarpally-45-acres")} className="text-primary font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary/60 transition-colors">Shankarpally 45 Acres</Link> HMDA open plot in the same corridor? This certified open-plots community offers HMDA &amp; RERA approvals for secure, ready-to-invest development.
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {highlightItems.map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-3 glass-card rounded-xl px-5 py-3.5 group hover:border-primary/10 transition-all duration-300"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary/[0.08] flex items-center justify-center shrink-0 group-hover:bg-primary/[0.15] transition-colors duration-300">
                        <CheckCircle className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm text-white/65 font-medium">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Sidebar — 2 cols */}
            <ScrollReveal delay={0.1} className="lg:col-span-2">
              <div className="glass-card-elevated rounded-2xl p-6 lg:p-7 space-y-5 lg:sticky lg:top-28">
                <div>
                  <p className="text-[9px] text-white/25 uppercase tracking-[0.15em] mb-1">
                    {t.startingFrom}
                  </p>
                  <p className="text-3xl font-bold text-gradient">{project.startingPrice}</p>
                </div>
                <div className="h-px bg-white/[0.04]" />
                <div>
                  <p className="text-[9px] text-white/25 uppercase tracking-[0.15em] mb-2">
                    {t.approvals}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <Shield className="h-4 w-4 text-emerald-400" />
                    {project.approval}
                  </div>
                </div>
                <div>
                  <p className="text-[9px] text-white/25 uppercase tracking-[0.15em] mb-2">
                    {t.bankLoan}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                    {t.availableFromLeadingBanks}
                  </div>
                </div>
                <div>
                  <p className="text-[9px] text-white/25 uppercase tracking-[0.15em] mb-2">
                    {t.clearTitle}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                    {t.verifiedLegalDocumentation}
                  </div>
                </div>
                <div className="h-px bg-white/[0.04]" />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cta_click", { event_category: "lead_generation", content_label: `WhatsApp - Sidebar - ${project.name}` })
                  }
                  className="btn-premium flex items-center justify-center gap-2.5 w-full bg-gradient-to-r from-primary to-primary-dark py-3.5 rounded-full text-[13px] font-semibold text-white glow-primary-strong"
                >
                  <MessageCircle className="h-4 w-4" /> {t.enquireNow}
                </a>
                <a
                  href={siteConfig.links.tel}
                  onClick={() =>
                    trackEvent("call_click", { event_category: "lead_generation", content_label: `Call - Sidebar - ${project.name}` })
                  }
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[13px] font-semibold text-white/60 hover:bg-white/[0.07] hover:border-primary/15 hover:text-primary transition-all duration-300"
                >
                  <Phone className="h-4 w-4" /> {siteConfig.contact.phone}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <PhasesShowcase project={project} />

      <ShowcaseMediaGallery project={project} />

      <DevelopmentUpdatesSection project={project} />

      <ProjectLayoutSection project={project} />

      <DocumentCentre project={project} />

      <DevelopmentTimeline project={project} />

      {/* ════════════════════════════════════════════
          SECTION 5 — PRICING TABLE
      ════════════════════════════════════════════ */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <SectionLabel as="h2">{t.pricingDetails}</SectionLabel>
            <div className="mt-6 glass-card-elevated rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="px-6 py-5 border-b border-white/[0.04] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {hasNumericPlotSizes ? t.availablePlotSizes : t.plotSizes}
                  </h3>
                  <p className="text-xs text-white/30 mt-0.5">
                    {hasNumericPlotSizes ? t.clearTitleNote : t.registrationNote}
                  </p>
                </div>
                <div className="px-4 py-2 rounded-xl glass">
                  <span className="text-xl font-bold text-gradient">
                    {project.startingPrice}
                  </span>
                </div>
              </div>

              {hasNumericPlotSizes ? (
                /* Table — numeric plot sizes */
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/[0.04]">
                        <th className="px-6 py-3.5 text-left text-[10px] text-white/25 uppercase tracking-[0.15em] font-semibold">
                          {t.plotSize}
                        </th>
                        <th className="px-6 py-3.5 text-left text-[10px] text-white/25 uppercase tracking-[0.15em] font-semibold hidden sm:table-cell">
                          {t.type}
                        </th>
                        <th className="px-6 py-3.5 text-left text-[10px] text-white/25 uppercase tracking-[0.15em] font-semibold hidden md:table-cell">
                          {t.approval}
                        </th>
                        <th className="px-6 py-3.5 text-right text-[10px] text-white/25 uppercase tracking-[0.15em] font-semibold">
                          {t.status}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {plotSizeArray.map((size) => (
                        <tr
                          key={size}
                          className="border-b border-white/[0.02] hover:bg-white/[0.01] transition-colors duration-200"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded-lg bg-primary/[0.06] flex items-center justify-center">
                                <Ruler className="h-3.5 w-3.5 text-primary/50" />
                              </div>
                              <span className="text-sm font-semibold text-white/75">
                                {size}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 hidden sm:table-cell">
                            <span className="text-xs text-white/40">
                              {parseInt(size) <= 200
                                ? t.standard
                                : parseInt(size) <= 400
                                ? t.premium
                                : t.luxury}
                            </span>
                          </td>
                          <td className="px-6 py-4 hidden md:table-cell">
                            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400/70 font-medium">
                              <CheckCircle className="h-3 w-3" /> {project.approval.split("·")[0].trim()}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                                project.isUpcoming
                                  ? "bg-amber-500/10 text-amber-400"
                                  : "bg-emerald-500/10 text-emerald-400"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  project.isUpcoming ? "bg-amber-400" : "bg-emerald-400"
                                }`}
                              />
                              {project.isUpcoming ? t.comingSoon : t.available}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                /* Placeholder — non-numeric plot sizes */
                <div className="px-6 py-10 flex flex-col items-center text-center">
                  <div className="h-14 w-14 rounded-2xl bg-primary/[0.06] flex items-center justify-center mb-4">
                    <Ruler className="h-6 w-6 text-primary/40" />
                  </div>
                  <p className="text-sm font-semibold text-white/60 mb-1">
                    {project.plotSizes}
                  </p>
                  <p className="text-xs text-white/30 max-w-sm">
                    {t.exactDimensionsNote}
                  </p>
                </div>
              )}

              {/* Footer note */}
              {hasNumericPlotSizes && (
                <div className="px-6 py-4 border-t border-white/[0.04] flex flex-wrap items-center gap-4">
                  {project.bankLoanAvailable !== false && (
                    <div className="flex items-center gap-2 text-xs text-white/25">
                      <Shield className="h-3.5 w-3.5 text-emerald-400/50" />
                      {t.bankLoanPreApproval}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-white/25">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-400/50" />
                    {t.registrationAssistance}
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 6 — AMENITIES
      ════════════════════════════════════════════ */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <SectionLabel as="h2">{t.premiumAmenities}</SectionLabel>
            <p className="mt-3 text-white/30 text-sm max-w-xl">
              {t.amenitiesIntro(project.amenities.length)}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              <AnimatePresence>
                {visibleAmenities.map((a, i) => (
                  <motion.div
                    key={a}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    className="flex items-center gap-4 glass-card rounded-xl px-5 py-4 group hover:border-primary/10 transition-all duration-300"
                  >
                    <div className="h-10 w-10 rounded-xl bg-primary/[0.06] flex items-center justify-center shrink-0 group-hover:bg-primary/[0.12] transition-colors duration-300 text-primary/60 group-hover:text-primary">
                      {getAmenityIcon(a)}
                    </div>
                    <span className="text-sm text-white/60 font-medium">{a}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {project.amenities.length > 8 && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => setAmenitiesExpanded(!amenitiesExpanded)}
                  className="inline-flex items-center gap-2 text-sm text-primary/60 hover:text-primary transition-colors duration-300 font-medium"
                >
                  {amenitiesExpanded
                    ? t.showLess
                    : t.viewAllAmenities(project.amenities.length)}
                  {amenitiesExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 6B — PROJECT VIDEOS
      ════════════════════════════════════════════ */}
      {([project.videoUrl, project.droneVideoUrl].filter(Boolean) as string[]).length > 0 && (
        <section className="pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <div className="flex flex-col items-center text-center mb-10">
                <SectionLabel>{t.media}</SectionLabel>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">{t.projectVideos}</h2>
                <p className="mt-3 max-w-2xl text-white/40 text-sm sm:text-base">
                  {t.videosIntro(project.name)}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {([project.videoUrl, project.droneVideoUrl].filter(Boolean) as string[]).map((src, i) => {
                  const embed = toEmbedUrl(src);
                  return embed ? (
                    <div key={`v-${i}`} className={`glass-card rounded-2xl overflow-hidden ${[project.videoUrl, project.droneVideoUrl].filter(Boolean).length === 1 ? "md:col-span-2" : ""}`}>
                      <div className="relative aspect-video bg-charcoal-dark">
                        <iframe
                          src={embed}
                          title={`${project.name} video ${i + 1}`}
                          className="absolute inset-0 h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                    </div>
                  ) : (
                    <div key={`v-${i}`} className="md:col-span-2">
                      <ProjectVideo src={src} poster={project.image} title={`${project.name} walkthrough`} />
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════
          SECTION 7 — LOCATION MAP + ADVANTAGES
      ════════════════════════════════════════════ */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <SectionLabel as="h2">{t.locationMap}</SectionLabel>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Map — 2 cols */}
              <div className="lg:col-span-2 glass-card-elevated rounded-2xl overflow-hidden">
                {project.mapsUrl ? (
                  <div className="relative h-80 lg:h-[28rem]">
                    <iframe
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(project.location)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                ) : (
                  <div className="h-80 lg:h-[28rem] flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-white/5 mx-auto mb-3" />
                      <p className="text-sm text-white/20">{t.mapComingSoon}</p>
                    </div>
                  </div>
                )}
                <div className="px-6 py-4 border-t border-white/[0.04] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-white/40 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary/50" /> {project.location}
                  </p>
                  {project.mapsUrl && (
                    <div className="flex items-center gap-3">
                      <a
                        href={getDirectionsUrl(project.mapsUrl, project.location)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary/[0.08] border border-primary/15 text-[11px] font-semibold text-primary hover:bg-primary/[0.15] transition-colors duration-300"
                      >
                        <Navigation className="h-3.5 w-3.5" /> {t.getDirections}
                      </a>
                      <a
                        href={project.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-300"
                      >
                        {t.openInMaps} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Location advantages — 1 col */}
              <div className="space-y-6">
                {project.locationAdvantages.length > 0 && (
                  <div className="glass-card-elevated rounded-2xl p-6">
                    <h3 className="text-base font-bold text-white mb-4">
                      {t.locationAdvantages}
                    </h3>
                    <div className="space-y-3">
                      {project.locationAdvantages.map((la) => (
                        <div
                          key={la}
                          className="flex items-start gap-3 group"
                        >
                          <div className="h-6 w-6 rounded-full bg-primary/[0.08] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/[0.15] transition-colors duration-300">
                            <MapPin className="h-3 w-3 text-primary/60" />
                          </div>
                          <span className="text-sm text-white/45 leading-relaxed">{la}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.connectivity && project.connectivity.length > 0 && (
                  <div className="glass-card-elevated rounded-2xl p-6">
                    <h3 className="text-base font-bold text-white mb-4">
                      {t.connectivityAccess}
                    </h3>
                    <div className="space-y-3">
                      {project.connectivity.map((c) => (
                        <div
                          key={c}
                          className="flex items-start gap-3 group"
                        >
                          <div className="h-6 w-6 rounded-full bg-emerald-500/[0.08] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500/[0.15] transition-colors duration-300">
                            <Navigation className="h-3 w-3 text-emerald-400/60" />
                          </div>
                          <span className="text-sm text-white/45 leading-relaxed">{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.nearbyLandmarks && project.nearbyLandmarks.length > 0 && (
                  <div className="glass-card-elevated rounded-2xl p-6">
                    <h3 className="text-base font-bold text-white mb-4">
                      {t.nearbyLandmarks}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.nearbyLandmarks.map((lm) => (
                        <span
                          key={lm}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-xs text-white/55 font-medium"
                        >
                          <MapPin className="h-3 w-3 text-primary/50 shrink-0" />
                          {lm}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 7B — LOCATION NOTES
      ════════════════════════════════════════════ */}
      {project.locationOverview && project.locationOverview.length > 0 && (
        <section className="pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <SectionLabel>{project.locationOverviewLabel ?? "Location in South Hyderabad"}</SectionLabel>
              <h2 className="mt-5 text-2xl font-bold tracking-tight mb-5">
                {project.locationOverviewHeading ? (
                  project.locationOverviewHeading
                ) : (
                  <>
                    Why Consider <span className="text-gradient">{getLocationShortName(project.location)}</span> for Real Estate
                  </>
                )}
              </h2>
              <div className="space-y-4 max-w-3xl">
                {project.locationOverview.map((p, i) => (
                  <p key={i} className="text-white/45 text-[0.95rem] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      <ProjectContentSections project={project} />

      {/* ════════════════════════════════════════════
          SECTION 8 — WHY INVEST
      ════════════════════════════════════════════ */}
      {whyInvestItems.length > 0 && (
        <section className="pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <SectionLabel as="h2">{t.whyInvestHeading(project.name)}</SectionLabel>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {whyInvestItems.map((wi, i) => (
                  <div
                    key={wi}
                    className="flex items-start gap-4 glass-card rounded-xl px-5 py-5 group hover:border-primary/10 transition-all duration-300"
                  >
                    <div className="h-10 w-10 rounded-xl bg-emerald-500/[0.08] flex items-center justify-center shrink-0 group-hover:bg-emerald-500/[0.15] transition-colors duration-300">
                      <span className="text-sm font-bold text-emerald-400">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="text-sm text-white/55 leading-relaxed pt-2">{wi}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════
          SECTION 8B — TESTIMONIALS
      ════════════════════════════════════════════ */}
      {testimonials.length > 0 && (
        <section className="pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <SectionLabel>{t.whatPeopleSay}</SectionLabel>
              <h2 className="mt-5 text-2xl font-bold tracking-tight mb-8">
                {t.clientTestimonials}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {testimonials.map((t, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-2xl p-6 flex flex-col"
                  >
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`h-3.5 w-3.5 ${s < (t.rating ?? 5) ? "text-amber-400 fill-amber-400" : "text-white/10"}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-white/50 leading-relaxed flex-1 mb-4">{t.text}</p>
                    <div className="flex items-center gap-3 border-t border-white/[0.04] pt-4">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <User className="h-4 w-4 text-primary/60" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white/70">{t.name}</p>
                        <p className="text-[11px] text-white/30">{[t.role, t.location].filter(Boolean).join(" · ")}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════
          SECTION 9 — ENQUIRY FORM + QUICK CONTACT
      ════════════════════════════════════════════ */}
      <section className="pb-16 lg:pb-20" id="enquiry">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="glass-card-elevated rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Form — 3 cols */}
                <div className="lg:col-span-3 p-8 lg:p-10">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {t.bookSiteVisitHeading}
                  </h3>
                  <p className="text-sm text-white/30 mb-7">
                    {t.siteVisitIntro(project.name)}
                  </p>

                  {formSubmitted ? (
                    <div className="glass-card rounded-xl p-10 text-center">
                      <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-emerald-400" />
                      </div>
                      <p className="text-lg font-bold text-white mb-1">{t.thankYou}</p>
                      <p className="text-sm text-white/35">
                        {t.thankYouBody}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="pd-name" className="block text-[10px] text-white/25 uppercase tracking-[0.12em] mb-1.5 font-medium">
                            {t.fullName}
                          </label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/15" />
                            <input
                              id="pd-name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white placeholder-white/15 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/10 transition-all duration-300"
                              placeholder={t.fullNamePlaceholder}
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="pd-phone" className="block text-[10px] text-white/25 uppercase tracking-[0.12em] mb-1.5 font-medium">
                            {t.phoneNumber}
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/15" />
                            <input
                              id="pd-phone"
                              type="tel"
                              required
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({ ...formData, phone: e.target.value })
                              }
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white placeholder-white/15 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/10 transition-all duration-300"
                              placeholder="+91 XXXXX XXXXX"
                              pattern="[\+]?[0-9\s\-\(\)]{10,15}"
                              title={t.validPhone}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="pd-email" className="block text-[10px] text-white/25 uppercase tracking-[0.12em] mb-1.5 font-medium">
                            {t.emailAddress}
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/15" />
                            <input
                              id="pd-email"
                              type="email"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                              }
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white placeholder-white/15 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/10 transition-all duration-300"
                              placeholder="arjunrealty246@gmail.com"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="pd-budget" className="block text-[10px] text-white/25 uppercase tracking-[0.12em] mb-1.5 font-medium">
                            {t.preferredBudget}
                          </label>
                          <select
                            id="pd-budget"
                            value={formData.budget}
                            onChange={(e) =>
                              setFormData({ ...formData, budget: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white/70 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/10 transition-all duration-300 appearance-none"
                          >
                            <option value="" className="bg-charcoal-dark">
                              {t.selectBudget}
                            </option>
                            {t.budgets.map((b) => (
                              <option key={b.key} value={b.key} className="bg-charcoal-dark">
                                {b.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="pd-message" className="block text-[10px] text-white/25 uppercase tracking-[0.12em] mb-1.5 font-medium">
                          {t.message}
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-3.5 top-3.5 h-4 w-4 text-white/15" />
                          <textarea
                            id="pd-message"
                            rows={3}
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({ ...formData, message: e.target.value })
                            }
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white placeholder-white/15 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/10 transition-all duration-300 resize-none"
                            placeholder={t.messagePlaceholder(project.name)}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={formSubmitting}
                        className="btn-premium w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-primary to-primary-dark py-4 rounded-full text-[13px] font-semibold text-white glow-primary-strong disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" /> {t.submitEnquiry}
                      </button>
                    </form>
                  )}
                </div>

                {/* Quick Contact Sidebar — 2 cols */}
                <div className="lg:col-span-2 bg-white/[0.01] border-l border-white/[0.04] p-8 lg:p-10 flex flex-col justify-center">
                  <h3 className="text-lg font-bold text-white mb-6">{t.quickContact}</h3>
                  <div className="space-y-4">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("cta_click", { event_category: "lead_generation", content_label: `WhatsApp - Quick Contact - ${project.name}` })
                      }
                      className="flex items-center gap-4 glass-card rounded-xl p-5 group hover:border-[#25D366]/20 transition-all duration-300"
                    >
                      <div className="h-12 w-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0">
                        <MessageCircle className="h-5 w-5 text-[#25D366]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white group-hover:text-[#25D366] transition-colors duration-300">
                          {t.whatsappEnquiry}
                        </p>
                        <p className="text-[11px] text-white/25">{t.quickResponse}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/15 group-hover:text-[#25D366] group-hover:translate-x-1 transition-all duration-300" />
                    </a>

                    <a
                      href={siteConfig.links.tel}
                      onClick={() =>
                        trackEvent("call_click", { event_category: "lead_generation", content_label: `Call - Quick Contact - ${project.name}` })
                      }
                      className="flex items-center gap-4 glass-card rounded-xl p-5 group hover:border-primary/20 transition-all duration-300"
                    >
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white group-hover:text-primary transition-colors duration-300">
                          {t.callNow}
                        </p>
                        <p className="text-[11px] text-white/25">{siteConfig.contact.phone}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/15 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                    </a>

                    <BrochureDownload
                      project={project}
                      variant="card"
                      onRequestAccess={(grant) =>
                        requestDocument({ documentName: t.brochureDocumentName, grant })
                      }
                    />

                    <button
                      onClick={() => {
                        trackEvent("site_visit", { event_category: "lead_generation", content_label: `Site Visit - Quick Contact - ${project.name}` });
                        setSiteVisitOpen(true);
                      }}
                      className="flex items-center gap-4 glass-card rounded-xl p-5 group hover:border-primary/20 transition-all duration-300 w-full"
                    >
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <CalendarCheck className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white group-hover:text-primary transition-colors duration-300">
                          {t.bookSiteVisit}
                        </p>
                        <p className="text-[11px] text-white/25">{t.freeGuidedVisit}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/15 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 9B — FAQ
      ════════════════════════════════════════════ */}
      {project.faqs && project.faqs.length > 0 && (
        <section className="pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <SectionLabel>{t.faqLabel}</SectionLabel>
              <h2 className="mt-5 text-2xl font-bold tracking-tight mb-8">
                {t.faqHeadingPre} <span className="text-gradient">{t.faqHeadingAccent}</span>
              </h2>
              <div className="space-y-3 max-w-3xl">
                {project.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-xl overflow-hidden group hover:border-white/[0.06] transition-all duration-300"
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                      aria-expanded={expandedFaq === i}
                      aria-controls={`pd-faq-panel-${i}`}
                      className="flex items-center justify-between w-full px-6 py-5 text-left"
                    >
                      <span className="text-sm font-semibold text-white/70 group-hover:text-white/90 transition-colors duration-300 pr-4">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-white/30 shrink-0 transition-transform duration-300 ${
                          expandedFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {expandedFaq === i && (
                        <motion.div
                          id={`pd-faq-panel-${i}`}
                          role="region"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-0 border-t border-white/[0.04]">
                            <p className="text-sm text-white/45 leading-relaxed mt-4">{faq.a}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      <ProjectFactsSection project={project} />

      {/* ════════════════════════════════════════════
          SECTION 10 — RELATED PROJECTS
      ════════════════════════════════════════════ */}
      {relatedProjects.length > 0 && (
        <section className="pb-16 lg:pb-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <SectionLabel>{t.exploreMore}</SectionLabel>
              <h2 className="mt-5 text-2xl font-bold tracking-tight mb-8">
                {t.relatedProjects}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((rp) => (
                  <Link key={rp.slug} href={getProjectHref(rp.slug)}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      className="glass-card rounded-2xl overflow-hidden group cursor-pointer h-full flex flex-col"
                    >
                      <div className="relative h-44 overflow-hidden bg-white/[0.02]">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Building2 className="h-14 w-14 text-white/[0.04] group-hover:text-primary/[0.08] transition-colors duration-500" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-charcoal-dark/30 to-transparent" />
                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/85 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                            {rp.badge}
                          </span>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors duration-500 tracking-tight mb-1">
                          {rp.name}
                        </h3>
                        <p className="flex items-center gap-1.5 text-[11px] text-white/35 mb-3">
                          <MapPin className="h-3 w-3 text-primary/60" /> {rp.location}
                        </p>
                        <div className="mt-auto pt-3 border-t border-white/[0.04] flex items-center justify-between">
                          <span className="text-xs text-white/30">{rp.startingPrice}</span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary group-hover:gap-2.5 transition-all duration-500">
                            View Details <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════
          SECTION 11 — RELATED INSIGHTS
      ════════════════════════════════════════════ */}
      {relatedInsights.length > 0 && (
        <section className="pb-16 lg:pb-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <SectionLabel>{t.marketIntelligence}</SectionLabel>
              <h2 className="mt-5 text-2xl font-bold tracking-tight mb-8">
                {t.relatedInsights}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedInsights.map((insight) => (
                  <Link key={insight.slug} href={`/insights/${insight.slug}`} className="block h-full">
                    <motion.div
                      whileHover={{ y: -8 }}
                      className="glass-card rounded-2xl p-6 flex flex-col h-full group relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary mb-3">
                        <CalendarDays className="h-3 w-3" /> {insight.category}
                      </span>
                      <h3 className="text-[15px] font-bold text-white tracking-tight leading-snug mb-2.5 group-hover:text-primary transition-colors duration-500">
                        {insight.title}
                      </h3>
                      <p className="text-[12px] text-white/35 leading-relaxed mb-4 line-clamp-2">{insight.excerpt}</p>
                      <span className="mt-auto inline-flex items-center gap-2 text-[12px] font-semibold text-primary">
                        Read Insight <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      <FinalCTASection project={project} />

      <StickyCTABar projectName={project.name} onSiteVisit={() => setSiteVisitOpen(true)} ctaLabel={t.siteVisit} />

      <div className="h-20 md:hidden" />

      <SiteVisitModal
        isOpen={siteVisitOpen}
        onClose={() => setSiteVisitOpen(false)}
        projectName={project.name}
      />

      <DocumentAccessGate
        request={documentRequest}
        onClose={closeDocumentAccess}
      />
    </DocumentAccessProvider>
  );
}
