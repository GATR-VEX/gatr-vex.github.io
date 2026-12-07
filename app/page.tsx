"use client";

import React, { useEffect, useState } from "react";
import { ConnectSection } from "@/components/ConnectSection";
import { SiteNav, type MarketingTab } from "@/components/SiteNav";
import { btnPrimary, pageMain } from "@/lib/ui";

// ============================================================================
// ICONS & ASSETS
// ============================================================================

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

/** Home hero banner — cycles in order; add/remove files under public/images/hero/ as needed */
const HERO_BANNER_IMAGES = [
  "/images/hero/GATRTeamPhoto.JPG",
  "/images/hero/GATRTeamPhoto1.jpg",
  "/images/hero/GATRTeamPhoto2.jpeg",
  "/images/hero/GATRTeamPhoto3.jpeg",
  "/images/hero/GATRTeamPhoto4.jpg",
  "/images/hero/GATRTeamPhoto5.jpg",
  "/images/hero/GATRTeamPhoto6.jpg",
  "/images/hero/GATRTeamPhoto7.jpeg",
];

// ============================================================================
// ORGANIZATION DATA
// ============================================================================

const NEWS_UPDATES = [
  { date: "APR 2026", title: "GATR1 takes home the Design Award at the VEX Robotics World Championship" },
  { date: "MAR 2026", title: "GATR2 receives an invite to attend the World Championship in St. Louis, Missouri" },
  { date: "FEB 2026", title: "GATR1 ranks #1 in both overall and autonomous skills in Marietta, Georgia, while GATR2 takes home the Judges Award" },
  { date: "FEB 2026", title: "GATR1 wins the Excellence Award at the Bristol Signature Event to qualify for the World Championship" },
  { date: "JAN 2026", title: "GATR2 takes home the Innovate Award at Auburn University for their custom swerve drive" },
  { date: "DEC 2025", title: "GATR1 and GATR2 take home the Judges and Design Awards, respectively, in Apopka" },
];

/** Roster line — Role / Major / Year / LinkedIn. Shown as “Major Year”. */
type RosterMember = {
  name: string;
  role: string;
  major: string;
  /** Grad year with apostrophe, e.g. '28 */
  year: string;
  image?: string;
  linkedin?: string;
};

function rosterDegreeLine(m: RosterMember): string {
  return `${m.major} ${m.year}`;
}

const ORGANIZATION_ROSTER: {
  eboard: RosterMember[];
  gatr1: RosterMember[];
  gatr2: RosterMember[];
  alumni: RosterMember[];
} = {
  eboard: [
    { name: "Logan Thomley", role: "President", major: "CS", year: "'28", image: "/images/teams/LoganThomley.jpg", linkedin: "https://www.linkedin.com/in/loganthomley/" },
    { name: "Zander Dyal", role: "Internal Vice President", major: "ME", year: "'28", image: "/images/teams/ZanderDyal.jpg", linkedin: "https://www.linkedin.com/in/zander-dyal/" },
  ],
  gatr1: [
    { name: "Davis Lester", role: "GATR1 Captain", major: "EE", year: "'28", image: "/images/teams/DavisLester.jpg", linkedin: "https://www.linkedin.com/in/davis-lester/" },
    { name: "Jason Iduyan", role: "Design Lead", major: "CPE", year: "'29", image: "/images/teams/JasonIduyan.jpg", linkedin: "https://www.linkedin.com/in/jasoniduyan/" },
    { name: "Lizzie Marchand", role: "Notebook Lead", major: "ARC", year: "'29", image: "/images/teams/LizzieMarchand.jpg", linkedin: "https://www.linkedin.com/in/elizabeth-marchand/" },
    { name: "Owen Colley", role: "Programmer & Builder", major: "CS", year: "'29", image: "/images/teams/OwenColley.jpg", linkedin: "https://www.linkedin.com/in/owenhcolley" },
    { name: "Matthew Delatorre", role: "Builder & Notebook", major: "ME", year: "'30", image: "/images/teams/MatthewDelatorre.jpg", linkedin: "https://www.linkedin.com/in/matthew-delatorre-476bb02b3" },
    { name: "David Dong", role: "Programmer & Builder", major: "CPE", year: "'30", image: "/images/teams/DavidDong.jpg", linkedin: "https://www.linkedin.com/in/houjun-dong" },
    { name: "John Drawdy", role: "Designer & Builder", major: "ME", year: "'30", image: "/images/teams/JohnDrawdy.jpg" },
    { name: "Dylan Lester", role: "Designer & Builder", major: "ME", year: "'30", image: "/images/teams/DylanLester.jpg", linkedin: "https://www.linkedin.com/in/lester-32p" },
    { name: "Jay Manohar", role: "Designer & Builder", major: "ME", year: "'30", image: "/images/teams/JayManohar.jpg", linkedin: "https://www.linkedin.com/in/jay-manohar-69468a374" },
    { name: "Jacob Sabelli", role: "Designer & Builder", major: "ME", year: "'29", image: "/images/teams/JacobSabelli.jpg", linkedin: "https://www.linkedin.com/in/jacob-sabelli/" },
    { name: "Adam Westphal", role: "Builder & Notebook", major: "PSE", year: "'29", image: "/images/teams/AdamWestphal.jpg", linkedin: "https://www.linkedin.com/in/adam-westphal-creol" },
  ],
  gatr2: [
    { name: "Will Schweisguth", role: "GATR2 Captain", major: "ME", year: "'28", image: "/images/teams/WillSchweisguth.jpg", linkedin: "https://www.linkedin.com/in/williamschw/" },
    { name: "Brady Warner", role: "Programming Lead", major: "ME", year: "'28", image: "/images/teams/BradyWarner.jpg", linkedin: "https://www.linkedin.com/in/bradywarner1" },
    { name: "Sebastian Vasquez", role: "Design Lead", major: "ME", year: "'29", image: "/images/teams/SebastianVasquez.jpg", linkedin: "https://www.linkedin.com/in/sebastian-c-vasquez/" },
    { name: "Edison Lara-Bojay", role: "Electronics Lead", major: "EE", year: "'28", image: "/images/teams/EdisonLara-Bojay.jpg", linkedin: "https://www.linkedin.com/in/edison-lara-bojay/" },
    { name: "David Arceo", role: "Designer & Builder", major: "BE", year: "'27", image: "/images/teams/DavidArceo.jpg", linkedin: "https://www.linkedin.com/in/david-arceo-zamora/" },
    { name: "Theron Borguetti", role: "Designer & Electronics", major: "CPE", year: "'28", image: "/images/teams/TheronBorguetti.jpg", linkedin: "https://www.linkedin.com/in/theron-borguetti" },
    { name: "Christian Caraballo", role: "Builder & Electronics", major: "EE", year: "'28", image: "/images/teams/ChristianCaraballo.jpg", linkedin: "https://www.linkedin.com/in/christiancaraballo/" },
    { name: "Joseph Cavnar", role: "Designer", major: "ME", year: "'28", image: "/images/teams/JosephCavnar.jpg", linkedin: "https://www.linkedin.com/in/joseph-cavnar" },
    { name: "Sagan Giardino", role: "Programmer & Electronics", major: "EE", year: "'28", image: "/images/teams/SaganGiardino.jpg", linkedin: "https://www.linkedin.com/in/sagangiardino/" },
    { name: "Vania Guadarrama", role: "Designer & Builder", major: "ME", year: "'28", image: "/images/teams/VaniaGuadarrama.jpg", linkedin: "https://www.linkedin.com/in/vania-guadarrama/" },
    { name: "Rohan Halarnkar", role: "Programmer", major: "EE", year: "'30", linkedin: "https://www.linkedin.com/in/rohanhalarnkar/" },
    { name: "Luke Henderson", role: "Designer, Builder & Notebook", major: "ChE", year: "'30", image: "/images/teams/LukeHenderson.jpg" },
    { name: "Nathan Hinkle", role: "Designer", major: "ME", year: "'28", image: "/images/teams/NathanHinkle.jpg", linkedin: "https://www.linkedin.com/in/nathan-hinkle/" },
    { name: "Julien Jaldin", role: "Designer & Builder", major: "ME", year: "'30", image: "/images/teams/JulienJaldin.jpg", linkedin: "https://www.linkedin.com/in/julien-antonio-jaldin-72487b440" },
    { name: "Khang Lam", role: "Builder", major: "ME", year: "'29", image: "/images/teams/KhangLam.jpg", linkedin: "https://www.linkedin.com/in/khang-lam1" },
    { name: "Connor Martin", role: "Programmer", major: "CPE", year: "'28", image: "/images/teams/ConnorMartin.jpg", linkedin: "https://www.linkedin.com/in/connor-d-martin/" },
    { name: "Cecily May", role: "Designer & Notebook", major: "BME", year: "'30", image: "/images/teams/CecilyMay.jpg", linkedin: "https://www.linkedin.com/in/cecilymay" },
    { name: "Hector Nava", role: "Designer & Builder", major: "ME", year: "'28", image: "/images/teams/HectorNava.jpg", linkedin: "https://www.linkedin.com/in/hnava12/" },
    { name: "Zack Parker", role: "Designer & Programmer", major: "ME", year: "'30", image: "/images/teams/ZackParker.jpg", linkedin: "https://www.linkedin.com/in/zackary-parker" },
    { name: "Ananya Srivatsan", role: "Builder & Notebook", major: "NE", year: "'30", image: "/images/teams/AnanyaSrivatsan.jpg", linkedin: "https://www.linkedin.com/in/ananya-srivatsan02" },
    { name: "Landry Vitale", role: "Programmer & Electronics", major: "EE", year: "'30", image: "/images/teams/LandryVitale.jpg", linkedin: "https://www.linkedin.com/in/landry-vitale-04394b42b/" },
    { name: "Daniel Weber", role: "Designer & Builder", major: "ME", year: "'30", image: "/images/teams/DanielWeber.jpg", linkedin: "https://www.linkedin.com/in/daniel-weber-324698446" },
    { name: "Weston Zamora", role: "Designer & Builder", major: "ME", year: "'30", image: "/images/teams/WestonZamora.jpg", linkedin: "https://www.linkedin.com/in/weston-zamora-a28a30272" },
  ],
  // Alumni: most recent departures first
  alumni: [
    { name: "Anastacia Delany", role: "GATR2", major: "ME", year: "'27", image: "/images/teams/AnastaciaDelany.jpg", linkedin: "https://www.linkedin.com/in/anastacia-delany/" },
    { name: "Sarah Kim", role: "External VP", major: "ACT", year: "'27", image: "/images/teams/SarahKim.jpg", linkedin: "https://www.linkedin.com/in/sarahkimuf/" },
    { name: "Cannon Spencer", role: "President", major: "CPE", year: "'26", image: "/images/teams/CannonSpencer.png", linkedin: "https://www.linkedin.com/in/cannon-spencer/" },
    { name: "Safid Alam", role: "GATR2", major: "ME", year: "'29", image: "/images/teams/SafidAlam.png", linkedin: "" },
    { name: "Seanpaul Areas", role: "GATR2", major: "ASE", year: "'29", image: "/images/teams/SeanpaulAreas.png", linkedin: "" },
    { name: "Emanuele Cavallaro", role: "GATR2", major: "ME", year: "'29", image: "/images/teams/EmanueleCavallaro.png", linkedin: "" },
    { name: "Maxene Davis", role: "GATR2", major: "ME", year: "'29", image: "/images/teams/MaxeneDavis.png", linkedin: "https://www.linkedin.com/in/maxenedavis/" },
    { name: "Nathaniel Levine", role: "GATR2", major: "BBA", year: "'29", image: "/images/teams/NathanielLevine.png", linkedin: "https://www.linkedin.com/in/nathaniel-levine/" },
    { name: "Sebastian Lopez", role: "GATR1", major: "ME", year: "'29", image: "/images/teams/SebastianLopez.png", linkedin: "https://www.linkedin.com/in/sebaslope/" },
    { name: "Alec McEwen", role: "GATR1", major: "CPE", year: "'29", image: "/images/teams/AlecMcewen.png", linkedin: "https://www.linkedin.com/in/alec-mcewen-814537366/" },
    { name: "Corina Polanco", role: "GATR1", major: "ME", year: "'29", image: "/images/teams/CorinaPolanco.png", linkedin: "" },
    { name: "Kyle Resetar", role: "GATR2", major: "ME", year: "'29", image: "/images/teams/KyleResetar.png", linkedin: "https://www.linkedin.com/in/kyle-resetar-94b171386/" },
    { name: "Vennela Sadineni", role: "GATR2", major: "CPE", year: "'29", image: "/images/teams/VennelaSadineni.png", linkedin: "https://www.linkedin.com/in/vennela-sadineni-662811293/" },
    { name: "Kaitlyn Campo", role: "GATR2", major: "ME", year: "'28", image: "/images/teams/KaitlynCampo.png", linkedin: "https://www.linkedin.com/in/kaitlyncampo/" },
    { name: "Brian Lin", role: "GATR1", major: "ME", year: "'28", image: "/images/teams/BrianLin.png", linkedin: "https://www.linkedin.com/in/brian-linuf/" },
    { name: "Ailey Smith", role: "GATR1 Captain", major: "ME", year: "'28", image: "/images/teams/AileySmith.png", linkedin: "https://www.linkedin.com/in/aileyksmith/" },
    { name: "Ryan Littler", role: "GATR2", major: "ME", year: "'27", image: "/images/teams/RyanLittler.png", linkedin: "https://www.linkedin.com/in/ryan-littler/" },
    { name: "Lucas Salas", role: "GATR2 Captain", major: "ME", year: "'27", image: "/images/teams/LucasSalas.png", linkedin: "https://www.linkedin.com/in/lucas-salas/" },
    { name: "Ivan Calderon", role: "GATR2", major: "ME", year: "'26", image: "/images/teams/IvanCalderon.png", linkedin: "https://www.linkedin.com/in/ivan-calex/" },
    { name: "Alan Gage", role: "GATR1", major: "ME", year: "'26", image: "/images/teams/AlanGage.webp", linkedin: "https://www.linkedin.com/in/alan-gage-929230292/" },
    { name: "Madison Chubb", role: "GATR1", major: "AE", year: "'25", image: "/images/teams/MadisonChubb.png", linkedin: "https://www.linkedin.com/in/madison-chubb-0338b4264/" },
    { name: "Sean Moody", role: "Captain", major: "EE", year: "'25", image: "/images/teams/SeanMoody.png", linkedin: "https://www.linkedin.com/in/smdy-89106b27b/" },
    { name: "Katelynn Shandik", role: "Captain", major: "CS", year: "'25", image: "/images/teams/KatelynnShandik.png", linkedin: "https://www.linkedin.com/in/katelynn-shandik-693998207/" },
    { name: "Eric Steyn", role: "President", major: "ME", year: "'25", image: "/images/teams/EricSteyn.png", linkedin: "https://www.linkedin.com/in/ericsteyn/" },
    { name: "Matthew Darrow", role: "GATR1", major: "CPE", year: "'24", image: "/images/teams/MatthewDarrow.png", linkedin: "https://www.linkedin.com/in/matthew-c-darrow/" },
    { name: "Thorsten Lannynd", role: "GATR1", major: "CS", year: "'24", image: "/images/teams/ThorstenLannynd.png", linkedin: "https://www.linkedin.com/in/thorstenlannynd/" },
    { name: "Christian Mosey", role: "GATR1", major: "CS", year: "'24", image: "/images/teams/ChristianMosey.png", linkedin: "https://www.linkedin.com/in/christianmosey/" },
    { name: "Carson Powers", role: "GATR1", major: "CPE", year: "'24", image: "/images/teams/CarsonPowers.png", linkedin: "https://www.linkedin.com/in/carson-alan-powers/" },
    { name: "Jack Sopotnick", role: "Captain", major: "ME", year: "'23", image: "/images/teams/JackSopotnick.png", linkedin: "https://www.linkedin.com/in/jack-sopotnick/" },
    { name: "Adam Ellenbogen", role: "GATR1", major: "ME", year: "'22", image: "/images/teams/AdamEllenbogen.png", linkedin: "https://www.linkedin.com/in/adam-ellenbogen-488478225/" },
    { name: "Cameron Soviero", role: "President", major: "CPE", year: "'22", image: "/images/teams/CameronSoviero.png", linkedin: "https://www.linkedin.com/in/cameronsoviero/" },
    { name: "Zachary Soviero", role: "Captain", major: "ECE", year: "'22", image: "/images/teams/ZacharySoviero.png", linkedin: "https://www.linkedin.com/in/zachsoviero/" },
  ],
};

// ============================================================================
// REUSABLE UI COMPONENTS
// ============================================================================

/**
 * MemberCard Component
 * Displays a clean, square profile picture with the member's details below.
 * If a 'linkedin' URL is provided in the data, it automatically wraps the entire 
 * card in a clickable link that opens in a new tab.
 */
const MemberCard = ({ m }: { m: RosterMember }) => {
  const initials = m.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const cardContent = (
    <div className="group cursor-pointer">
      <div className="aspect-square bg-surface mb-3 overflow-hidden rounded-2xl">
        {m.image ? (
          <img
            src={m.image}
            alt={m.name}
            className="w-full h-full rounded-2xl object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-2xl font-semibold text-ink-muted">
            {initials}
          </div>
        )}
      </div>
      <div className="font-heading text-[15px] font-medium text-ink group-hover:text-accent transition-colors">
        {m.name}
      </div>
      <div className="text-sm text-ink-muted mt-0.5">{m.role}</div>
      <div className="text-xs text-ink-muted/80 font-mono mt-1">
        {rosterDegreeLine(m)}
      </div>
    </div>
  );

  // Return as a link if they have a LinkedIn, otherwise return standard layout
  return m.linkedin ? (
    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="block">
      {cardContent}
    </a>
  ) : (
    cardContent
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

function HomeView() {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    if (HERO_BANNER_IMAGES.length <= 1) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;
    const id = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_BANNER_IMAGES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const advanceHero = () => {
    if (HERO_BANNER_IMAGES.length <= 1) return;
    setHeroIndex((i) => (i + 1) % HERO_BANNER_IMAGES.length);
  };

  return (
    <div>
      <section className="pb-10">
        <div
          className={`group relative aspect-[21/9] w-full overflow-hidden rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
            HERO_BANNER_IMAGES.length > 1 ? "cursor-pointer" : ""
          }`}
          aria-roledescription="carousel"
          aria-label={
            HERO_BANNER_IMAGES.length > 1
              ? "Team photos — click or press Enter for next"
              : "Team photo"
          }
          tabIndex={HERO_BANNER_IMAGES.length > 1 ? 0 : undefined}
          onClick={advanceHero}
          onKeyDown={(e) => {
            if (HERO_BANNER_IMAGES.length <= 1) return;
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              advanceHero();
            }
          }}
        >
          {HERO_BANNER_IMAGES.map((src, i) => (
            <img
              key={src}
              src={src}
              alt="GATR Robotics Team"
              className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                i === heroIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="pointer-events-none absolute inset-0 z-[1] bg-ink/5" />
          {HERO_BANNER_IMAGES.length > 1 && (
            <div
              className="pointer-events-none absolute bottom-4 left-1/2 z-[2] flex -translate-x-1/2 gap-1.5"
              aria-hidden
            >
              {HERO_BANNER_IMAGES.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    i === heroIndex ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="grid md:grid-cols-12 gap-12 md:gap-16 py-4">
        <div className="md:col-span-8">
          <div className="page-title mb-6">
            <h2 className="title-text">GATR VEX Robotics @ UF</h2>
          </div>
          <p className="text-sm text-ink-muted leading-relaxed mb-8">
            GATR VEX is the premiere robotics competition organization at the University of Florida. 
            We focus on the intersection of mechanical and software design to compete within the VEX U robotics competition. 
            We&apos;re comprised of two teams—GATR1 and GATR2—that function as fully independent competition units. Each team conceptualizes, builds, and programs its own distinct robots, competing alongside one another throughout the season.
          </p>
          <a
            href="https://github.com/GATR-VEX"
            target="_blank"
            rel="noopener noreferrer"
            className={btnPrimary}
          >
            <GithubIcon className="w-4 h-4 mr-2" /> GitHub Organization
          </a>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-heading text-sm font-medium text-ink mb-4 pb-2 border-b border-rule">
            Latest Updates
          </h3>
          <div className="space-y-5">
            {NEWS_UPDATES.map((item, i) => (
              <div key={i}>
                <div className="text-xs font-medium text-accent mb-1">
                  {item.date}
                </div>
                <div className="text-sm text-ink leading-snug">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function parseTab(value: string | null): MarketingTab {
  if (value === "people" || value === "connect" || value === "home") return value;
  return "home";
}

export default function LabWebsite() {
  const [activeTab, setActiveTab] = useState<MarketingTab>("home");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setActiveTab(parseTab(params.get("tab")));
  }, []);

  const onTabChange = (tab: MarketingTab) => {
    setActiveTab(tab);
    const url = tab === "home" ? "/" : `/?tab=${tab}`;
    window.history.replaceState(null, "", url);
  };

  // --- VIEW: PEOPLE / ROSTER PAGE ---
  const People = () => (
    <div className="py-2">
      <div className="page-title mb-12">
        <h2 className="title-text">Meet the Team</h2>
      </div>

      {/* Executive Board */}
      <div className="mb-16">
        <h3 className="font-heading text-sm font-medium text-ink mb-8 pb-2 border-b border-rule">
          Executive Board
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
          {ORGANIZATION_ROSTER.eboard.map((m, i) => (
            <MemberCard key={i} m={m} />
          ))}
        </div>
      </div>

      {/* GATR1 Roster */}
      <div className="mb-16">
        <h3 className="font-heading text-sm font-medium text-ink mb-8 pb-2 border-b border-rule">
          GATR 1 Roster
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
          {ORGANIZATION_ROSTER.gatr1.map((m, i) => (
            <MemberCard key={i} m={m} />
          ))}
        </div>
      </div>

      {/* GATR2 Roster */}
      <div className="mb-16">
        <h3 className="font-heading text-sm font-medium text-ink mb-8 pb-2 border-b border-rule">
          GATR 2 Roster
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
          {ORGANIZATION_ROSTER.gatr2.map((m, i) => (
            <MemberCard key={i} m={m} />
          ))}
        </div>
      </div>

      {/* Alumni */}
      <div className="mb-8">
        <h3 className="font-heading text-sm font-medium text-ink mb-8 pb-2 border-b border-rule">
          Alumni
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
          {ORGANIZATION_ROSTER.alumni.map((m, i) => (
            <MemberCard key={`${m.name}-${i}`} m={m} />
          ))}
        </div>
      </div>
    </div>
  );

  // --- VIEW: CONNECT ---
  const Connect = () => <ConnectSection />;

  return (
    <div className="min-h-screen bg-white text-foreground w-full overflow-x-hidden">
      <SiteNav activeTab={activeTab} onTabChange={onTabChange} />

      <main className={pageMain}>
        {activeTab === "home" && <HomeView />}
        {activeTab === "people" && <People />}
        {activeTab === "connect" && <Connect />}
      </main>
    </div>
  );
}
