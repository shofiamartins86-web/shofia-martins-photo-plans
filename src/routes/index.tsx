import { createFileRoute } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import avatarAsset from "@/assets/shofia-profile-v2.jpg.asset.json";
import coverAsset from "@/assets/shofia-cover-v2.png.asset.json";

const assetOrigin = "https://shofia-martins-photo-plans.lovable.app";
const avatarImg = new URL(avatarAsset.url, assetOrigin).href;
const coverImg = new URL(coverAsset.url, assetOrigin).href;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shofia Martins | Privacy" },
      { name: "description", content: "Conheça o perfil de Shofia Martins, veja os planos de assinatura e acesse conteúdos exclusivos." },
      { property: "og:title", content: "Shofia Martins | Privacy" },
      { property: "og:description", content: "Perfil de Shofia Martins com conteúdos exclusivos e planos de assinatura." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

/* ---------------- i18n ---------------- */
type Lang = "pt" | "en" | "es";
type Dict = {
  live: string;
  bio: string;
  location: string;
  subscriptions: string;
  oneMonth: string;
  threeMonths: string;
  lifetime: string;
  promo: string;
  bestChoice: string;
  copyright: string;
  posts: string;
  media: string;
  filters: { all: string; foryou: string; photos: string; videos: string };
  locked: string;
  unlock: string;
  more: string;
  footer: string;
  localeTime: string;
  modal: {
    title: string;
    benefits: string[];
    haveOnly: string;
    instant: string;
    generatePix: string;
  };
};
const dicts: Record<Lang, Dict> = {
  pt: {
    live: "Ao vivo",
    bio:
      "Oi, amores! Estou super animada por começar essa jornada incrível com vocês no meu Privacy! Conteúdos exclusivos, vídeos que já gravei com algumas amigas, ex-namorados e até minha rotina durante o banho. Te espero aqui!",
    location: "Copacabana, Rio de Janeiro",
    subscriptions: "Assinaturas",
    oneMonth: "1 mês de acesso",
    threeMonths: "3 meses de acesso",
    lifetime: "ACESSO VITALÍCIO",
    promo: "Promoção ativa hoje",
    bestChoice: "★ MELHOR ESCOLHA",
    copyright:
      "Todo e qualquer conteúdo publicado neste perfil (fotos, vídeos, áudios, textos e demais materiais) é propriedade exclusiva de Shofia Martins (CPF/CNPJ regularizado), nos termos da Lei 9.610/98 (Direitos Autorais).",
    posts: "594 Postagens",
    media: "647 Mídias",
    filters: { all: "Todos", foryou: "Para Você", photos: "Fotos", videos: "Vídeos" },
    locked: "Bloqueado",
    unlock: "Desbloquear conteúdo",
    more: "Mais opções",
    footer: "Todos os direitos reservados",
    localeTime: "pt-BR",
    modal: {
      title: "Tenha acesso a tudo isso:",
      benefits: [
        "Acesso ao conteúdo exclusivo",
        "Chat exclusivo comigo",
        "Cancele a qualquer hora",
        "Sua chance de ter acesso a mim e me conhecer de verdade",
      ],
      haveOnly: "Tenha apenas {plan}",
      instant: "Acesso imediato após pagamento",
      generatePix: "Gerar PIX",
    },
  },
  en: {
    live: "Live",
    bio:
      "Hi, loves! I'm super excited to start this incredible journey with you on my Privacy! Exclusive content, videos I've recorded with some friends, ex-boyfriends and even my shower routine. I'll be waiting for you here!",
    location: "Copacabana, Rio de Janeiro, Brazil",
    subscriptions: "Subscriptions",
    oneMonth: "1 month access",
    threeMonths: "3 months access",
    lifetime: "LIFETIME ACCESS",
    promo: "Promo active today",
    bestChoice: "★ BEST CHOICE",
    copyright:
      "All content published on this profile (photos, videos, audios, texts and other materials) is the exclusive property of Shofia Martins, under the terms of Brazilian Law 9.610/98 (Copyright).",
    posts: "594 Posts",
    media: "647 Media",
    filters: { all: "All", foryou: "For You", photos: "Photos", videos: "Videos" },
    locked: "Locked",
    unlock: "Unlock content",
    more: "More options",
    footer: "All rights reserved",
    localeTime: "en-US",
    modal: {
      title: "Get access to all of this:",
      benefits: [
        "Access to exclusive content",
        "Exclusive chat with me",
        "Cancel anytime",
        "Your chance to access me and really get to know me",
      ],
      haveOnly: "Get only {plan}",
      instant: "Instant access after payment",
      generatePix: "Generate PIX",
    },
  },
  es: {
    live: "En vivo",
    bio:
      "¡Hola, amores! ¡Estoy súper emocionada de empezar esta increíble aventura con ustedes en mi Privacy! Contenido exclusivo, videos que grabé con algunas amigas, ex-novios e incluso mi rutina en la ducha. ¡Los espero aquí!",
    location: "Copacabana, Rio de Janeiro, Brasil",
    subscriptions: "Suscripciones",
    oneMonth: "1 mes de acceso",
    threeMonths: "3 meses de acceso",
    lifetime: "ACCESO VITALICIO",
    promo: "Promoción activa hoy",
    bestChoice: "★ MEJOR ELECCIÓN",
    copyright:
      "Todo el contenido publicado en este perfil (fotos, videos, audios, textos y demás materiales) es propiedad exclusiva de Shofia Martins, según los términos de la Ley brasileña 9.610/98 (Derechos de Autor).",
    posts: "594 Publicaciones",
    media: "647 Medios",
    filters: { all: "Todos", foryou: "Para Ti", photos: "Fotos", videos: "Videos" },
    locked: "Bloqueado",
    unlock: "Desbloquear contenido",
    more: "Más opciones",
    footer: "Todos los derechos reservados",
    localeTime: "es-ES",
    modal: {
      title: "Ten acceso a todo esto:",
      benefits: [
        "Acceso al contenido exclusivo",
        "Chat exclusivo conmigo",
        "Cancela cuando quieras",
        "Tu oportunidad de tener acceso a mí y conocerme de verdad",
      ],
      haveOnly: "Obtén solo {plan}",
      instant: "Acceso inmediato tras el pago",
      generatePix: "Generar PIX",
    },
  },
};
const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({
  lang: "pt",
  setLang: () => {},
  t: dicts.pt,
});
const useLang = () => useContext(LangCtx);

function PrivacyPage() {
  const [tab, setTab] = useState<"posts" | "media">("posts");
  const [lang, setLang] = useState<Lang>("pt");
  return (
    <LangCtx.Provider value={{ lang, setLang, t: dicts[lang] }}>
      <div className="min-h-screen bg-background" >
        <TopBar />
        <main className="mx-auto w-full max-w-[720px] px-3 pb-16 pt-4 sm:px-4">
          <ProfileCard />
          <TabsBar active={tab} onChange={setTab} />
          <PreviewGrid />
        </main>
        <Footer />
      </div>
    </LangCtx.Provider>
  );
}

/* ---------------- Top bar ---------------- */
function TopBar() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const langs: { code: Lang; label: string }[] = [
    { code: "pt", label: "PT" },
    { code: "en", label: "EN" },
    { code: "es", label: "ES" },
  ];
  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-card/90 backdrop-blur">
      <div className="relative mx-auto flex h-20 max-w-[720px] items-center justify-center px-4">
        <a href="/" aria-label="Privacy" className="flex items-baseline">
          <span className="text-[26px] font-extrabold tracking-normal text-foreground sm:text-[30px]">
            privacy
          </span>
          <span className="ml-0.5 inline-block h-2 w-2 translate-y-[-1px] rounded-full bg-primary sm:h-2.5 sm:w-2.5" />
        </a>

        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <Button variant="profile" size="natural"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-secondary"
          >
            <GlobeIcon className="h-4 w-4 text-primary" />
            {lang.toUpperCase()}
          </Button>
          {open && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
              <div className="absolute right-0 z-20 mt-2 w-28 overflow-hidden rounded-xl border border-border bg-card shadow-lg">
                {langs.map((l) => (
                  <Button variant="profile" size="natural"
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold ${
                      lang === l.code
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {l.label}
                  </Button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

/* ---------------- Profile card ---------------- */
type Plan = { key: "1m" | "3m" | "life"; title: string; price: string; originalPrice?: string; discountBadge?: string; best?: boolean; href: string };

function ProfileCard() {
  const { t, lang } = useLang();
  const liveTime = useLiveClock(lang);
  const priceTable = {
    pt: { p1: "R$ 39,90", p3: "R$ 59,90", p3o: "R$ 129,90", pl: "R$ 89,90", plo: "R$ 299,90" },
    en: { p1: "$ 10.00", p3: "$ 17.98", p3o: "$ 35.96", pl: "$ 27.98", plo: "$ 89.98" },
    es: { p1: "€ 10,00", p3: "€ 17,98", p3o: "€ 35,96", pl: "€ 27,98", plo: "€ 89,98" },
  } as const;
  const pp = priceTable[lang];
  const plans: Plan[] = [
    { key: "1m", title: t.oneMonth, price: pp.p1, href: "https://pay.sharkautomacoes.com/7d9b3f3f" },
    { key: "3m", title: t.threeMonths, price: pp.p3, originalPrice: pp.p3o, discountBadge: "50% OFF", href: "https://pay.sharkautomacoes.com/bb91e909" },
    { key: "life", title: t.lifetime, price: pp.pl, originalPrice: pp.plo, discountBadge: "70% OFF", best: true, href: "https://pay.sharkautomacoes.com/a76d1264" },
  ];
  const [openPlan, setOpenPlan] = useState<Plan | null>(null);
  return (
    <section className="overflow-hidden rounded-3xl bg-card shadow-profile">
      <div className="relative h-44 w-full overflow-hidden sm:h-56">
        <img src={coverImg} alt="Capa do perfil de Shofia Martins" className="h-full w-full object-cover" />
        <div className="absolute right-3 top-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <StatPill icon={<PhotoIcon className="h-3.5 w-3.5" />} label="503" />
          <StatPill icon={<VideoIcon className="h-3.5 w-3.5" />} label="320" />
          <StatPill icon={<LockIcon className="h-3.5 w-3.5" />} label="32" />
          <StatPill icon={<HeartIcon className="h-3.5 w-3.5" />} label="86k" />
        </div>
      </div>

      <div className="relative px-5 pb-4">
        <div className="relative -mt-12 inline-block">
          <div className="avatar-ring rounded-full p-[3px]" >
            <img
              src={avatarImg}
              alt="Shofia Martins"
              className="h-24 w-24 rounded-full border-4 border-card object-cover"
            />
          </div>
          <div
            className="brand-fill absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-card px-2.5 py-[3px] text-[9px] font-extrabold uppercase tracking-normal text-primary-foreground shadow-live"
            
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-card opacity-80" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-card" />
            </span>
            {t.live}
            {liveTime && <span className="opacity-90">· {liveTime}</span>}
          </div>
        </div>
      </div>

      <div className="px-5 pb-5">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-foreground">
          Shofia Martins
          <VerifiedBadge />
        </h1>
        <p className="mt-0.5 text-sm font-medium text-muted-foreground">@shofia_martins</p>

        <p className="mt-4 whitespace-pre-line break-words text-[15px] leading-relaxed text-foreground">
          {t.bio}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <PinIcon className="h-4 w-4 text-primary" />
          {t.location}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <a
            href="https://www.instagram.com/shofiaa.martins?lqvp=NGdjZzY3c3NxMnJh"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-secondary hover:text-primary"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
        </div>

        <div id="assinaturas" className="mt-7 scroll-mt-24">
          <h2 className="text-xl font-extrabold text-foreground">{t.subscriptions}</h2>

          <div className="mt-4 space-y-3">
            {plans.filter((plan) => !plan.best).map((plan) => <PlanCard key={plan.key} plan={plan} onSelect={setOpenPlan} />)}
            <div className="flex items-center gap-2 px-1 text-sm font-semibold text-primary">
              <BoltIcon className="h-4 w-4" />
              {t.promo}
            </div>
            {plans.filter((plan) => plan.best).map((plan) => <PlanCard key={plan.key} plan={plan} onSelect={setOpenPlan} />)}
          </div>

          <p className="mt-6 text-[11.5px] leading-relaxed text-muted-foreground">
            {t.copyright}
          </p>
        </div>
      </div>
      {openPlan && <PlanModal initial={openPlan} plans={plans} onClose={() => setOpenPlan(null)} />}
    </section>
  );
}

/* ---------------- Plan card ---------------- */
function PlanCard({ plan, onSelect }: { plan: Plan; onSelect: (p: Plan) => void }) {
  const { t } = useLang();
  const { title, price, originalPrice, discountBadge, best } = plan;
  if (best) {
    return (
      <div className="relative">
        <div
          className="brand-fill absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] font-extrabold tracking-normal text-primary-foreground shadow"
          
        >
          {t.bestChoice}
        </div>
        <Button variant="profile" size="natural"
          type="button"
          onClick={() => onSelect(plan)}
          className="best-plan group flex w-full items-center justify-between rounded-2xl border-2 px-5 py-4 text-left transition hover:scale-[1.01]"

        >
          <span className="text-[15px] font-extrabold tracking-normal text-foreground">
            {title}
          </span>
          <span className="plan-prices flex items-center gap-2">
            {discountBadge && (
              <span
                className="brand-fill rounded-md px-2 py-0.5 text-[10px] font-bold text-primary-foreground"
                
              >
                {discountBadge}
              </span>
            )}
            {originalPrice && (
              <span className="text-xs font-medium text-muted-foreground line-through">
                {originalPrice}
              </span>
            )}
            <span className="text-lg font-extrabold text-primary">{price}</span>
          </span>
        </Button>
      </div>
    );
  }

  return (
    <Button variant="profile" size="natural"
      type="button"
      onClick={() => onSelect(plan)}
      className="flex w-full items-center justify-between rounded-2xl border border-accent bg-secondary px-5 py-4 text-left transition hover:bg-accent"
    >
      <span className="text-[15px] font-bold text-foreground">{title}</span>
      <span className="plan-prices flex items-center gap-2">
        {discountBadge && (
          <span className="rounded-md bg-card/70 px-2 py-0.5 text-[10px] font-bold text-foreground">
            {discountBadge}
          </span>
        )}
        {originalPrice && (
          <span className="text-xs font-medium text-muted-foreground line-through">
            {originalPrice}
          </span>
        )}
        <span className="text-lg font-extrabold text-foreground">{price}</span>
      </span>
    </Button>
  );
}

/* ---------------- Plan modal ---------------- */
function PlanModal({ initial, plans, onClose }: { initial: Plan; plans: Plan[]; onClose: () => void }) {
  const { t } = useLang();
  const [selected, setSelected] = useState<Plan>(initial);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previousFocus = document.activeElement;
    const closeButton = document.querySelector<HTMLButtonElement>('[aria-label="Fechar"]');
    closeButton?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const controls = Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"] button, [role="dialog"] a'));
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", handleKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-overlay p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="plan-modal-title"
        className="checkout-dialog relative w-full max-w-md overflow-hidden rounded-t-3xl bg-checkout text-primary-foreground shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Button variant="profile" size="natural"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card/10 text-primary-foreground hover:bg-card/20"
        >
          ✕
        </Button>

        <div className="relative h-24 w-full overflow-hidden">
          <img src={coverImg} alt="" className="h-full w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-checkout" />
        </div>

        <div className="px-5 pb-5">
          <div className="relative z-10 -mt-8 flex items-center gap-3">
            <img
              src={avatarImg}
              alt=""
              className="h-14 w-14 rounded-full border-2 border-checkout object-cover"
            />
            <div>
              <div className="flex items-center gap-1.5 text-base font-bold">
                Shofia Martins <VerifiedBadge small />
              </div>
              <div className="text-xs text-primary-foreground/60">@shofia_martins</div>
            </div>
          </div>

          <h3 id="plan-modal-title" className="mt-5 text-center text-lg font-extrabold">{t.modal.title}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {t.modal.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <span className="mt-0.5 text-primary">✓</span>
                <span className="text-primary-foreground/90">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2.5">
            {plans.map((p) => {
              const active = p.key === selected.key;
              return (
                <Button variant="profile" size="natural"
                  key={p.key}
                  onClick={() => setSelected(p)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                    active
                      ? "border-primary bg-gradient-to-r from-plan-start to-plan-end text-foreground"
                      : "border-card/15 bg-card/5 text-primary-foreground hover:bg-card/10"
                  }`}
                >
                  <span className="flex flex-col">
                    <span className="text-sm font-bold">{p.title}</span>
                    {p.discountBadge && (
                      <span className={`text-[10px] font-bold ${active ? "text-primary" : "text-primary"}`}>
                        {p.discountBadge}
                      </span>
                    )}
                  </span>
                  <span className="text-sm font-extrabold">{p.price}</span>
                </Button>
              );
            })}
          </div>

          <p className="mt-5 text-center text-xs text-primary-foreground/70">
            {t.modal.haveOnly.replace("{plan}", selected.title)}
          </p>
          <p className="mt-1 text-center text-4xl font-extrabold tracking-normal">{selected.price}</p>
          <p className="mt-1 text-center text-xs font-semibold text-success">{t.modal.instant}</p>

          <a
            href={selected.href}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-fill mt-4 block w-full rounded-2xl py-3.5 text-center text-base font-extrabold text-primary-foreground shadow-lg transition hover:opacity-95"
            
          >
            {t.modal.generatePix}
          </a>
        </div>
      </div>
    </div>
  );
}


/* ---------------- Tabs + Grid ---------------- */
function TabsBar({
  active,
  onChange,
}: {
  active: "posts" | "media";
  onChange: (v: "posts" | "media") => void;
}) {
  const { t } = useLang();
  const base =
    "flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition";
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-card p-2 shadow-profile">
      <Button variant="profile" size="natural"
        onClick={() => onChange("posts")}
        className={`${base} ${
          active === "posts"
            ? "bg-secondary text-primary"
            : "text-muted-foreground hover:bg-secondary"
        }`}
      >
        <PostIcon className="h-4 w-4" />
        {t.posts}
      </Button>
      <Button variant="profile" size="natural"
        onClick={() => onChange("media")}
        className={`${base} ${
          active === "media"
            ? "bg-secondary text-primary"
            : "text-muted-foreground hover:bg-secondary"
        }`}
      >
        <GalleryIcon className="h-4 w-4" />
        {t.media}
      </Button>
    </div>
  );
}

function PreviewGrid() {
  const { t } = useLang();
  const filters = [t.filters.all, t.filters.foryou, t.filters.photos, t.filters.videos];
  const [activeFilter, setActiveFilter] = useState(0);

  return (
    <div className="mt-4 overflow-hidden rounded-3xl bg-card p-4 shadow-profile">
      <div className="mb-4 flex items-center gap-3">
        <img
          src={avatarImg}
          alt=""
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
            Shofia Martins <VerifiedBadge small />
          </div>
          <div className="text-xs text-muted-foreground">@shofia_martins</div>
        </div>
        <a
          href="#assinaturas"
          aria-label={t.more}
          className="rounded-full px-2 text-lg text-muted-foreground hover:bg-secondary hover:text-primary"
        >
          ⋮
        </a>
      </div>

      <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
        {filters.map((label, i) => {
          const isActive = activeFilter === i;
          return (
            <Button variant="profile" size="natural"
              key={label}
              onClick={() => setActiveFilter(i)}
              className={
                isActive
                  ? "rounded-full bg-primary px-3 py-1 text-primary-foreground"
                  : "rounded-full bg-secondary px-3 py-1 text-muted-foreground hover:bg-accent"
              }
            >
              {label}
            </Button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 9 }).map((_, i) => (
          <LockedTile key={i} index={i} />
        ))}
      </div>

      <a
        href="#assinaturas"
        className="mt-4 block w-full rounded-xl border border-accent py-3 text-center text-sm font-bold text-primary hover:bg-secondary"
      >
        {t.unlock}
      </a>
    </div>
  );
}

function LockedTile({ index }: { index: number }) {
  const { t } = useLang();
  return (
    <a
      href="#assinaturas"
      className={`locked-tile tile-${index % 6} relative block aspect-square overflow-hidden rounded-xl cursor-pointer transition-transform hover:scale-[1.02]`}
    >
      <div className="absolute inset-0 backdrop-blur-md" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground">
        <LockIcon className="h-6 w-6 drop-shadow" />
        <span className="mt-1 text-[10px] font-semibold opacity-90">{t.locked}</span>
      </div>
    </a>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-border bg-card py-6 text-center text-xs text-muted-foreground">
      © {new Date().getFullYear()} privacy. · {t.footer}
    </footer>
  );
}

/* ---------------- Helpers ---------------- */
function useLiveClock(lang: Lang) {
  const [t, setT] = useState("");
  useEffect(() => {
    setT(fmt(new Date(), lang));
    const id = setInterval(() => setT(fmt(new Date(), lang)), 60_000);
    return () => clearInterval(id);
  }, [lang]);
  return t;
}
function fmt(d: Date, lang: Lang) {
  return d.toLocaleTimeString(dicts[lang].localeTime, { hour: "2-digit", minute: "2-digit" });
}

function StatPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="flex items-center gap-1 rounded-full bg-stat px-2 py-1 text-[11px] font-semibold text-primary-foreground backdrop-blur">
      {icon}
      {label}
    </span>
  );
}

function VerifiedBadge({ small }: { small?: boolean }) {
  const size = small ? "h-3.5 w-3.5" : "h-5 w-5";
  return (
    <span
      className={`brand-fill inline-flex ${size} items-center justify-center rounded-full text-primary-foreground`}
      
      aria-label="Verificado"
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3">
        <path
          d="M5 12.5l4 4 10-10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/* ---------- Icons (inline SVG) ---------- */
function Icon({ children, className }: { children: React.ReactNode; className?: string | undefined }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}
const PhotoIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="9" cy="11" r="2" />
    <path d="M21 17l-5-5-8 8" />
  </Icon>
);
const VideoIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <rect x="3" y="6" width="13" height="12" rx="2" />
    <path d="M16 10l5-3v10l-5-3z" />
  </Icon>
);
const LockIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <rect x="4" y="11" width="16" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 018 0v3" />
  </Icon>
);
const HeartIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <path d="M20.8 6.6a5 5 0 00-7.1 0L12 8.3l-1.7-1.7a5 5 0 10-7.1 7.1L12 22l8.8-8.3a5 5 0 000-7.1z" />
  </Icon>
);
const PinIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);
const InstagramIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </Icon>
);
const BoltIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
  </Icon>
);
const PostIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 9h10M7 13h10M7 17h6" />
  </Icon>
);
const GalleryIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </Icon>
);
const GlobeIcon = (p: { className?: string | undefined }) => (
  <Icon className={p.className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
  </Icon>
);
