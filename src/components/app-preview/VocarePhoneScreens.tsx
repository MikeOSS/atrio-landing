"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Bookmark,
  Calendar,
  Church,
  Compass,
  Eye,
  Heart,
  HeartHandshake,
  Lightbulb,
  Lock,
  MapPin,
  MessageCircle,
  PauseCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  X,
} from "lucide-react";
import {
  REAL_OPENING_PROMPTS,
  SYNTHETIC_EVENTS,
  SYNTHETIC_PARISHES,
  SYNTHETIC_PRAYERS,
  SYNTHETIC_PROFILES,
  type AppFeatureId,
} from "@/data/vocare-content";

/* ========================================================================== */
/* HIGH-FIDELITY VOCARE SMARTPHONE HARDWARE SHELL                             */
/* ========================================================================== */

interface VocarePhoneFrameProps {
  activeTab: AppFeatureId;
  onSelectTab?: (tab: AppFeatureId) => void;
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}

const PHONE_TABS: {
  id: AppFeatureId;
  label: string;
  icon: typeof Compass;
}[] = [
  { id: "descobrir", label: "Descobrir", icon: Compass },
  { id: "matches", label: "Matches", icon: Heart },
  { id: "conversas", label: "Conversas", icon: MessageCircle },
  { id: "comunidade", label: "Comunidade", icon: Church },
  { id: "perfil", label: "Perfil", icon: User },
];

export function VocarePhoneFrame({
  activeTab,
  onSelectTab,
  children,
  className = "",
  compact = false,
}: VocarePhoneFrameProps) {
  return (
    <div
      className={`shadow-device relative mx-auto flex flex-col rounded-[42px] border border-gold/25 bg-gradient-to-b from-[#233831] via-[#132620] to-[#0B1914] p-[8px] ${
        compact ? "h-[496px] w-full max-w-[258px]" : "h-[600px] w-[304px] sm:h-[620px] sm:w-[314px]"
      } ${className}`}
    >
      {/* Subtle metallic gold highlight rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] rounded-[40px] border border-ivory/10"
      />

      {/* Inner OLED Display — matches Flutter Tokens.ivory (#FCF9F2) */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[34px] bg-[#FCF9F2] text-[#122F33]">
        {/* Realistic iOS Status Bar + Dynamic Island */}
        <div className="flex shrink-0 items-center justify-between bg-[#F7F5EB] px-5 pb-1.5 pt-2.5 text-[10.5px] font-semibold text-[#122F33] tabular-nums">
          <span>9:41</span>
          <span
            aria-hidden="true"
            className="h-[18px] w-[74px] rounded-full bg-[#122F33]"
          />
          <span className="flex items-center gap-1 text-[9.5px] text-[#4D6268]">
            <span>5G</span>
            <span className="inline-block h-2 w-3.5 rounded-[2px] border border-[#4D6268] p-[1px]">
              <span className="block h-full w-full rounded-[1px] bg-[#096451]" />
            </span>
          </span>
        </div>

        {/* Active App Screen Content */}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          {children}
        </div>

        {/* Authentic 5-Destination Flutter AppNavigationShell */}
        <div className="flex shrink-0 items-center justify-between border-t border-[#D9E3DA] bg-[#FCF9F2]/96 px-2 pb-2.5 pt-1.5 backdrop-blur-sm">
          {PHONE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            const Tag = onSelectTab ? "button" : "div";
            return (
              <Tag
                key={tab.id}
                {...(onSelectTab
                  ? {
                      type: "button" as const,
                      onClick: () => onSelectTab(tab.id),
                      "aria-label": `Ver aba ${tab.label}`,
                    }
                  : {})}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1 transition-colors ${
                  onSelectTab ? "cursor-pointer hover:bg-[#096451]/6" : ""
                }`}
              >
                <span
                  className={`flex h-6 w-10 items-center justify-center rounded-full transition-colors ${
                    isActive
                      ? "bg-[#D9EFE9] text-[#096451]"
                      : "text-[#4D6268]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span
                  className={`text-[9px] font-semibold tracking-[-0.01em] ${
                    isActive ? "text-[#096451]" : "text-[#4D6268]"
                  }`}
                >
                  {tab.label}
                </span>
              </Tag>
            );
          })}
        </div>

        {/* Home indicator bar */}
        <div className="flex justify-center bg-[#FCF9F2] pb-1.5">
          <span
            aria-hidden="true"
            className="h-[3.5px] w-24 rounded-full bg-[#122F33]/20"
          />
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* SCREEN 1: DESCOBRIR (Faithful to apps/mobile/lib/features/discovery/)      */
/* ========================================================================== */

export function DiscoverPhoneScreen({
  interactive = true,
}: {
  interactive?: boolean;
}) {
  const [profileKey, setProfileKey] = useState<"clara" | "rafael">("clara");
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const profile = SYNTHETIC_PROFILES[profileKey];

  const triggerFeedback = (msg: string, toggleProfile = false) => {
    if (!interactive) return;
    setToast(msg);
    if (toggleProfile) {
      setProfileKey((prev) => (prev === "clara" ? "rafael" : "clara"));
      setSaved(false);
    }
    window.setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 1800);
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#F7F5EB] to-[#FCF9F2] px-3 pt-2 pb-2">
      {/* Top AppBar */}
      <div className="flex items-center justify-between px-1 pb-2">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.06em] text-[#096451] uppercase">
            Descobrir
          </p>
          <p className="text-[15px] font-bold leading-tight text-[#122F33]">
            Namoro
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#D9E3DA] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#122F33]">
          <MapPin className="h-3 w-3 text-[#096451]" aria-hidden="true" />
          <span>Campinas</span>
        </span>
      </div>

      {/* PersonCard faithful to card.dart */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[22px] border border-[#D9E3DA] bg-white shadow-[0_10px_24px_-12px_rgba(18,47,51,0.18)]">
        <div className="relative h-[53%] w-full shrink-0 overflow-hidden bg-[#193D32]">
          <Image
            src={profile.photo}
            alt={`Foto ilustrativa do perfil sintético de ${profile.name}`}
            fill
            sizes="300px"
            className="object-cover object-[50%_24%] transition-opacity duration-300"
          />
          {/* Photo progress indicator bars */}
          <div className="absolute inset-x-3 top-2.5 flex gap-1">
            <span className="h-1 flex-1 rounded-full bg-[#E7B769]" />
            <span className="h-1 flex-1 rounded-full bg-white/55" />
            <span className="h-1 flex-1 rounded-full bg-white/55" />
          </div>
          {/* Explainable Affinity badge from card.dart */}
          <div className="absolute bottom-2 left-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#122F33]/90 px-2.5 py-0.5 text-[9.5px] font-semibold text-[#FCF9F2] backdrop-blur-sm">
              <Sparkles className="h-2.5 w-2.5 text-[#E7B769]" aria-hidden="true" />
              <span>{profile.reason}</span>
            </span>
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex flex-1 flex-col justify-between p-3">
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="text-[16px] font-extrabold tracking-tight text-[#122F33]">
                {profile.name}, {profile.age}
              </h4>
              {profile.verified && (
                <BadgeCheck
                  className="h-4 w-4 text-[#096451]"
                  aria-label="Identidade verificada"
                />
              )}
            </div>
            <p className="text-[10.5px] font-semibold text-[#4D6268]">
              {profile.proximity} · {profile.city}
            </p>
            <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-[1.42] text-[#122F33]/88">
              {profile.bio}
            </p>
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            {profile.hobbies.slice(0, 4).map((hobby) => (
              <span
                key={hobby}
                className="rounded-full border border-[#D9E3DA] bg-[#F0F3EC] px-2 py-0.5 text-[9.5px] font-semibold text-[#122F33]"
              >
                {hobby}
              </span>
            ))}
          </div>
        </div>

        {/* Subtle interactive feedback toast */}
        {toast && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 rounded-xl bg-[#122F33] px-3 py-1.5 text-center text-[10.5px] font-medium text-[#FCF9F2] shadow-lg">
            {toast}
          </div>
        )}
      </div>

      {/* 4 Authentic Action Buttons from browse.dart */}
      <div className="mt-2.5 flex items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => triggerFeedback("Próximo perfil sintético", true)}
          aria-label="Passar perfil de exemplo"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9E3DA] bg-white text-[#4D6268] transition-transform hover:border-[#122F33]/40 active:scale-95"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => triggerFeedback("Super Like ilustrativo enviado")}
          aria-label="Super Like de exemplo"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7B769] text-[#122F33] transition-transform hover:brightness-95 active:scale-95"
        >
          <Star className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => triggerFeedback("Curtida ilustrativa enviada", true)}
          aria-label="Curtir perfil de exemplo"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#096451] text-white shadow-[0_8px_18px_-6px_rgba(9,100,81,0.55)] transition-transform hover:bg-[#074F40] active:scale-95"
        >
          <Heart className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            if (!interactive) return;
            setSaved((prev) => {
              const next = !prev;
              triggerFeedback(
                next ? "Adicionado aos favoritos" : "Removido dos favoritos"
              );
              return next;
            });
          }}
          aria-label="Salvar nos favoritos"
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform active:scale-95 ${
            saved
              ? "border-[#096451] bg-[#D9EFE9] text-[#096451]"
              : "border-[#D9E3DA] bg-white text-[#4D6268]"
          }`}
        >
          <Bookmark
            className="h-4 w-4"
            fill={saved ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* SCREEN 2: MATCHES (Faithful to apps/mobile/lib/features/matches/)          */
/* ========================================================================== */

export function MatchesPhoneScreen() {
  const [filter, setFilter] = useState<"todos" | "namoro" | "amizade">("todos");
  const [promptIdx, setPromptIdx] = useState(0);

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#F7F5EB] to-[#FCF9F2] px-3.5 pt-2.5 pb-2">
      <div className="flex items-center justify-between">
        <h4 className="text-[17px] font-extrabold tracking-tight text-[#122F33]">
          Matches
        </h4>
        <span className="rounded-full bg-[#D9EFE9] px-2 py-0.5 text-[9.5px] font-bold text-[#096451]">
          Interesse mútuo
        </span>
      </div>

      {/* Mode Filter Pills from matches_screen.dart */}
      <div className="mt-2 flex gap-1.5">
        {(
          [
            ["todos", "Todos"],
            ["namoro", "Namoro"],
            ["amizade", "Amizade"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-colors ${
              filter === id
                ? "bg-[#096451] text-white"
                : "border border-[#D9E3DA] bg-white text-[#4D6268]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Fresh Matches Horizontal Rail */}
      <p className="mt-3 text-[10px] font-bold tracking-[0.04em] text-[#4D6268] uppercase">
        Conexões novas
      </p>
      <div className="mt-1.5 flex gap-3">
        {[
          {
            name: "Clara",
            tag: "Namoro",
            photo: SYNTHETIC_PROFILES.clara.photo,
            show: filter !== "amizade",
          },
          {
            name: "Rafael",
            tag: "Amizade",
            photo: SYNTHETIC_PROFILES.rafael.photo,
            show: filter !== "namoro",
          },
        ]
          .filter((item) => item.show)
          .map((person) => (
            <div key={person.name} className="flex flex-col items-center">
              <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-[#E7B769] ring-offset-2 ring-offset-[#FCF9F2]">
                <Image
                  src={person.photo}
                  alt={`Foto ilustrativa de ${person.name}`}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <span className="mt-1 text-[11px] font-bold text-[#122F33]">
                {person.name}
              </span>
              <span className="text-[9.5px] font-semibold text-[#096451]">
                {person.tag}
              </span>
            </div>
          ))}
      </div>

      {/* Real Opening Prompt Card from matches_screen.dart */}
      <div className="mt-3 rounded-[18px] border border-[#E7B769]/45 bg-[#FFFDF8] p-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-[#825600]">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ideia para começar</span>
          </span>
          <button
            type="button"
            onClick={() =>
              setPromptIdx((prev) => (prev + 1) % REAL_OPENING_PROMPTS.length)
            }
            className="text-[10px] font-bold text-[#096451] underline underline-offset-2"
          >
            Outra ideia
          </button>
        </div>
        <p className="font-app-serif mt-1.5 text-[12px] leading-[1.45] text-[#122F33]">
          “{REAL_OPENING_PROMPTS[promptIdx]}”
        </p>
      </div>

      {/* Active Match Tile */}
      <p className="mt-3 text-[10px] font-bold tracking-[0.04em] text-[#4D6268] uppercase">
        Conversas iniciadas
      </p>
      <div className="mt-1.5 flex items-center gap-2.5 rounded-[16px] border border-[#D9E3DA] bg-white p-2.5">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
          <Image
            src={SYNTHETIC_PROFILES.clara.photo}
            alt="Clara"
            fill
            sizes="48px"
            className="object-cover object-top"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <span className="text-[12.5px] font-bold text-[#122F33]">
              Clara
            </span>
            <BadgeCheck className="h-3.5 w-3.5 text-[#096451]" aria-hidden="true" />
          </div>
          <p className="truncate text-[10.5px] text-[#4D6268]">
            Namoro · Interesse mútuo hoje
          </p>
        </div>
        <Heart className="h-4 w-4 text-[#096451]" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ========================================================================== */
/* SCREEN 3: CONVERSAS (Faithful to chat_screen.dart & conversations_screen)  */
/* ========================================================================== */

export function ConversationsPhoneScreen() {
  return (
    <div className="flex h-full flex-col bg-[#FCF9F2]">
      {/* Chat Header faithful to ADR 0017 */}
      <div className="flex items-center justify-between border-b border-[#D9E3DA] bg-[#F7F5EB] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <div className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-[#096451]/30">
            <Image
              src={SYNTHETIC_PROFILES.clara.photo}
              alt="Clara"
              fill
              sizes="40px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="flex items-center gap-1 text-[12.5px] font-bold leading-tight text-[#122F33]">
              <span>Clara</span>
              <BadgeCheck className="h-3.5 w-3.5 text-[#096451]" aria-hidden="true" />
            </p>
            <p className="text-[9.5px] font-semibold text-[#4D6268]">
              Namoro · Toque para ver perfil
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#D9E3DA] bg-white px-2 py-0.5 text-[9.5px] font-semibold text-[#096451]">
          Proteção
        </span>
      </div>

      {/* Subtle search hint bar */}
      <div className="border-b border-[#D9E3DA]/60 bg-white/70 px-3 py-1.5">
        <div className="flex items-center gap-1.5 text-[10px] text-[#4D6268]">
          <Search className="h-3 w-3" aria-hidden="true" />
          <span>Conversa protegida · Denúncia e bloqueio gratuitos</span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex flex-1 flex-col justify-center gap-2.5 px-3 py-3">
        <div className="self-center rounded-full bg-[#F0F3EC] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#4D6268]">
          Hoje · Interesse mútuo
        </div>

        <div className="max-w-[84%] self-start rounded-[16px] rounded-tl-[4px] border border-[#D9E3DA] bg-white px-3 py-2 text-[11.5px] leading-[1.45] text-[#122F33]">
          A paz, Rafael! Vi que você também lê Chesterton. Qual livro tem
          acompanhado sua semana?
          <span className="mt-1 block text-right text-[9px] text-[#4D6268]">
            18:42
          </span>
        </div>

        <div className="max-w-[84%] self-end rounded-[16px] rounded-tr-[4px] bg-[#096451] px-3 py-2 text-[11.5px] leading-[1.45] text-white">
          A paz, Clara! Estou relendo Ortodoxia devagar. E você, ainda vai à
          leitura orante na Santa Cruz aos sábados?
          <span className="mt-1 block text-right text-[9px] text-white/75">
            18:45
          </span>
        </div>

        <div className="max-w-[84%] self-start rounded-[16px] rounded-tl-[4px] border border-[#D9E3DA] bg-white px-3 py-2 text-[11.5px] leading-[1.45] text-[#122F33]">
          Sim! Podemos combinar um café depois da Missa se fizer sentido para
          você.
          <span className="mt-1 block text-right text-[9px] text-[#4D6268]">
            18:47
          </span>
        </div>
      </div>

      {/* Safe Composer Bar */}
      <div className="border-t border-[#D9E3DA] bg-white px-3 py-2">
        <div className="flex items-center justify-between rounded-full border border-[#D9E3DA] bg-[#F7F5EB] px-3 py-1.5 text-[11px] text-[#4D6268]">
          <span>Escreva com respeito...</span>
          <span className="rounded-full bg-[#096451] px-2.5 py-0.5 text-[10px] font-bold text-white">
            Enviar
          </span>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* SCREEN 4: COMUNIDADE (Faithful to community_screen.dart)                   */
/* ========================================================================== */

export function CommunityPhoneScreen() {
  const [subTab, setSubTab] = useState<"eventos" | "paroquias" | "oracao">(
    "eventos"
  );
  const [joinedEvent, setJoinedEvent] = useState<string | null>(null);
  const [prayedIds, setPrayedIds] = useState<Record<string, boolean>>({});

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#F7F5EB] to-[#FCF9F2] px-3.5 pt-2.5 pb-2">
      <h4 className="text-[17px] font-extrabold tracking-tight text-[#122F33]">
        Comunidade
      </h4>

      {/* Real 3 Community Sections from community_screen.dart */}
      <div className="mt-2 flex gap-1.5">
        {(
          [
            ["eventos", "Eventos", Calendar],
            ["paroquias", "Paróquias", Church],
            ["oracao", "Oração", HeartHandshake],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
              subTab === id
                ? "bg-[#096451] text-white"
                : "border border-[#D9E3DA] bg-white text-[#4D6268]"
            }`}
          >
            <Icon className="h-3 w-3" aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <p className="mt-2 text-[10.5px] leading-snug text-[#4D6268]">
        Você pode participar mesmo com o perfil privado.
      </p>

      <div className="mt-2.5 flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
        {subTab === "eventos" &&
          SYNTHETIC_EVENTS.slice(0, 2).map((ev) => {
            const isJoined = joinedEvent === ev.id;
            return (
              <div
                key={ev.id}
                className="rounded-[16px] border border-[#D9E3DA] bg-white p-2.5"
              >
                <p className="text-[12px] font-bold leading-snug text-[#122F33]">
                  {ev.title}
                </p>
                <p className="mt-0.5 text-[10px] text-[#4D6268]">{ev.venue}</p>
                <p className="mt-1 text-[10px] font-bold text-[#096451]">
                  {ev.date}
                </p>
                <button
                  type="button"
                  onClick={() => setJoinedEvent(isJoined ? null : ev.id)}
                  className={`mt-2 w-full rounded-full py-1.5 text-[10.5px] font-bold transition-colors ${
                    isJoined
                      ? "bg-[#D9EFE9] text-[#096451]"
                      : "bg-[#096451] text-white"
                  }`}
                >
                  {isJoined ? "Inscrição confirmada" : "Participar"}
                </button>
              </div>
            );
          })}

        {subTab === "paroquias" &&
          SYNTHETIC_PARISHES.map((p) => (
            <div
              key={p.id}
              className="flex items-start gap-2.5 rounded-[16px] border border-[#D9E3DA] bg-white p-2.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D9EFE9] text-[#096451]">
                <Church className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-bold text-[#122F33]">{p.name}</p>
                <p className="text-[10px] text-[#4D6268]">{p.address}</p>
                <p className="mt-0.5 text-[10px] text-[#096451]">{p.note}</p>
              </div>
            </div>
          ))}

        {subTab === "oracao" &&
          SYNTHETIC_PRAYERS.slice(0, 2).map((pr) => {
            const prayed = Boolean(prayedIds[pr.id]);
            return (
              <div
                key={pr.id}
                className="rounded-[16px] border border-[#D9E3DA] bg-white p-2.5"
              >
                <p className="text-[10px] font-semibold text-[#4D6268]">
                  {pr.author}
                </p>
                <p className="font-app-serif mt-1 text-[11.5px] leading-[1.45] text-[#122F33]">
                  {pr.text}
                </p>
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setPrayedIds((prev) => ({
                        ...prev,
                        [pr.id]: !prev[pr.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold transition-colors ${
                      prayed
                        ? "border-[#096451] bg-[#096451] text-white"
                        : "border-[#096451]/40 text-[#096451]"
                    }`}
                  >
                    <HeartHandshake className="h-3 w-3" aria-hidden="true" />
                    <span>Rezei ({pr.initialCount + (prayed ? 1 : 0)})</span>
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* SCREEN 5: PERFIL (Faithful to preview.dart, meeting.dart & settings.dart)  */
/* ========================================================================== */

export function ProfilePhoneScreen() {
  const [discernmentMode, setDiscernmentMode] = useState(false);

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#F7F5EB] to-[#FCF9F2] px-3.5 pt-2.5 pb-2">
      {/* Profile Summary Header */}
      <div className="flex items-center gap-3 rounded-[18px] border border-[#D9E3DA] bg-white p-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#096451]/30">
          <Image
            src={SYNTHETIC_PROFILES.clara.photo}
            alt="Clara"
            fill
            sizes="56px"
            className="object-cover object-top"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-[14px] font-extrabold text-[#122F33]">
            <span>Clara, 27</span>
            <BadgeCheck className="h-3.5 w-3.5 text-[#096451]" aria-hidden="true" />
          </p>
          <p className="text-[10.5px] text-[#4D6268]">
            Campinas · {discernmentMode ? "Namoro em pausa" : "Perfil pronto"}
          </p>
        </div>
      </div>

      {/* Como apareço pill */}
      <div className="mt-2.5 flex items-center justify-between rounded-[14px] bg-[#096451] px-3 py-2 text-white">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold">
          <Eye className="h-3.5 w-3.5 text-[#E7B769]" aria-hidden="true" />
          <span>Prévia «Como apareço»</span>
        </span>
        <span className="text-[9.5px] font-semibold text-[#D9EFE9]">
          Fotos aprovadas
        </span>
      </div>

      {/* Grouped Real Controls */}
      <div className="mt-2.5 flex flex-1 flex-col gap-2">
        {/* Modo Discernimento Interactive Toggle */}
        <button
          type="button"
          onClick={() => setDiscernmentMode((v) => !v)}
          className="flex items-center justify-between rounded-[15px] border border-[#D9E3DA] bg-white px-3 py-2.5 text-left transition-colors hover:border-[#096451]/40"
        >
          <div className="flex items-center gap-2.5">
            <PauseCircle
              className="h-4 w-4 shrink-0 text-[#096451]"
              aria-hidden="true"
            />
            <div>
              <p className="text-[11.5px] font-bold text-[#122F33]">
                Modo discernimento
              </p>
              <p className="text-[9.5px] text-[#4D6268]">
                {discernmentMode
                  ? "Ativo · Comunidade preservada"
                  : "Pausa namoro sem sair da comunidade"}
              </p>
            </div>
          </div>
          <span
            className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
              discernmentMode ? "bg-[#096451]" : "bg-[#D9E3DA]"
            }`}
          >
            <span
              className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${
                discernmentMode ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>

        {/* Encontro Seguro */}
        <div className="flex items-center gap-2.5 rounded-[15px] border border-[#D9E3DA] bg-white px-3 py-2.5">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-[#096451]"
            aria-hidden="true"
          />
          <div>
            <p className="text-[11.5px] font-bold text-[#122F33]">
              Encontro seguro
            </p>
            <p className="text-[9.5px] text-[#4D6268]">
              Plano privado salvo apenas neste aparelho
            </p>
          </div>
        </div>

        {/* Privacidade & LGPD */}
        <div className="flex items-center gap-2.5 rounded-[15px] border border-[#D9E3DA] bg-white px-3 py-2.5">
          <Lock
            className="h-4 w-4 shrink-0 text-[#096451]"
            aria-hidden="true"
          />
          <div>
            <p className="text-[11.5px] font-bold text-[#122F33]">
              Privacidade e direitos LGPD
            </p>
            <p className="text-[9.5px] text-[#4D6268]">
              Exportação, consentimentos e exclusão gratuitos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
