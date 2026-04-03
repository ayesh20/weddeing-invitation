import { useState } from 'react';
import './App.css';

/* ─────────────────────────────────────────────────────────
   WEDDING DETAILS  ← edit here to customise
───────────────────────────────────────────────────────── */
const WEDDING = {
  bride: {
    name: 'Nimesha',
    fullName: 'W. T. Nimesha Dilhara',
    role: 'Bride',
    parents: 'Daughter of\nMr. & Mrs. Wickramasinghe',
    avatar: '👰',
  },
  groom: {
    name: 'Kavinda',
    fullName: 'K. A. Kavinda Sandaruwan',
    role: 'Groom',
    parents: 'Son of\nMr. & Mrs. Dahanayake',
    avatar: '🤵',
  },
  date: 'Saturday, May 24 · 2025',
  time: '10:00 AM',
  venue: {
    name: 'Crystal Garden Banquet Hall',
    address: '123, Lotus Road,\nNuwaraeliya, Sri Lanka',
    mapsUrl: 'https://maps.google.com',
  },
  rsvp: {
    deadline: 'May 10, 2025',
    phone: '+94 71 234 5678',
    whatsapp: '+94 71 234 5678',
    email: 'nimesha.kavinda@wedding.lk',
  },
  schedule: [
    { time: '9:30 AM', event: 'Arrival of Guests', desc: 'Welcome drinks & floral arrangements' },
    { time: '10:00 AM', event: 'Wedding Ceremony', desc: 'Sacred rituals & exchange of vows' },
    { time: '12:00 PM', event: 'Lunch Reception', desc: 'Buffet & wedding cake cutting' },
    { time: '2:00 PM', event: 'Photography & Entertainment', desc: 'Live music & photo sessions' },
    { time: '5:00 PM', event: 'Evening Reception', desc: 'Cocktails & dinner banquet' },
    { time: '8:00 PM', event: 'Grand Finale', desc: 'Fireworks & farewell' },
  ],
  quote: {
    text: '"Two souls, one heart — bound by love and blessed by God."',
    source: '— Ecclesiastes 4:9',
  },
};

/* ─────────────────────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────────────────────── */

/** Thin gold divider with centre diamond */
function GoldDivider() {
  return (
    <div className="flex items-center gap-3 my-5">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-soft/70" />
      <span className="text-[10px] text-gold-soft">✦</span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-soft/70" />
    </div>
  );
}

/** Glassmorphism card wrapper with top accent line */
function Card({ children, className = '', id }) {
  return (
    <div
      id={id}
      className={`relative w-full max-w-lg rounded-2xl border border-gold-main/60
        bg-white/[.18] text-center
        backdrop-blur-lg px-10 py-8 ${className}`}
    >
      {/* top accent */}
      <div className="absolute left-6 right-6 top-0 h-px bg-gradient-to-l from-transparent via-gold-soft/80 to-transparent rounded-full" />
      {children}
    </div>
  );
}

/** Section label + script title */
function SectionHeader({ label, title }) {
  return (
    <>
      <p className="font-montserrat text-[10px] uppercase tracking-[4px] text-gold-soft/80 mb-1">
        {label}
      </p>
      <h2
        className="font-great-vibes leading-tight mb-5
          bg-[linear-gradient(135deg,#f5e6c0,#c9a84c)] bg-clip-text text-transparent"
        style={{ fontSize: 'clamp(34px,9vw,46px)' }}
      >
        {title}
      </h2>
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   ENVELOPE COVER
───────────────────────────────────────────────────────── */
function EnvelopeCover({ onOpen }) {
  const [closing, setClosing] = useState(false);

  const handleOpen = () => {
    setClosing(true);
    setTimeout(onOpen, 680);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-5
        ${closing ? 'animate-close' : ''}`}
    >
      {/* Floating wrapper */}
      <div className="animate-float relative w-[min(420px,92vw)]">

        {/* Card */}
        <div
          className="relative overflow-hidden rounded-2xl border-5 border-gold-soft
            bg-gradient-to-br from-gold-lightest to-cream
            px-8 pb-10 pt-12 text-center
            shadow-[0_0_0_1px_rgba(201,168,76,0.3),0_24px_80px_rgba(80,50,10,0.65),inset_0_1px_0_rgba(255,255,255,0.85)]"
        >
          {/* Top gold accent bar */}
          <div className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-gold-deep via-gold-soft to-gold-deep" />

          {/* Corner ornaments */}
          <span className="absolute left-3 top-3 -rotate-45 text-base text-gold-main opacity-20">❧</span>
          <span className="absolute right-3 top-3   rotate-45 text-base text-gold-main opacity-20">❧</span>
          <span className="absolute bottom-3 left-3  rotate-[135deg]  text-base text-gold-main opacity-20">❧</span>
          <span className="absolute bottom-3 right-3 rotate-[-135deg] text-base text-gold-main opacity-20">❧</span>

          {/* Star ornament */}
          <p className="mb-2 tracking-[12px] text-gold-main opacity-70"
            style={{ fontSize: 'clamp(18px,4.5vw,24px)' }}>
            ✦ ✦ ✦
          </p>

          {/* Sub-heading */}
          <p className="mb-3 font-montserrat font-medium uppercase tracking-[4px] text-[#9e800a]"
            style={{ fontSize: 'clamp(9px,2.2vw,11px)' }}>
            Together with their families
          </p>

          {/* Thin divider */}
          <div className="mx-auto mb-4 h-px w-14 bg-gradient-to-r from-transparent via-gold-main to-transparent" />

          {/* Bride name */}
          <p
            className="font-great-vibes leading-none
              bg-[linear-gradient(160deg,#a07830_0%,#c9a84c_45%,#e8c97e_70%,#c9a84c_100%)]
              bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(52px,13vw,78px)' }}
          >
            {WEDDING.bride.name}
          </p>

          {/* Ampersand */}
          <p className="font-great-vibes text-gold-soft"
            style={{ fontSize: 'clamp(28px,7vw,40px)', margin: '-4px 0' }}>
            &amp;
          </p>

          {/* Groom name */}
          <p
            className="font-great-vibes leading-none
              bg-[linear-gradient(160deg,#a07830_0%,#c9a84c_45%,#e8c97e_70%,#c9a84c_100%)]
              bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(52px,13vw,78px)' }}
          >
            {WEDDING.groom.name}
          </p>

          {/* Divider */}
          <div className="mx-auto my-4 h-px w-14 bg-gradient-to-r from-transparent via-gold-main to-transparent" />

          {/* Date badge */}
          <div
            className="mx-auto mb-2 inline-block rounded-full border border-gold-soft
              bg-gold-light/40 px-5 py-1.5 font-cormorant tracking-[2px] text-[#6b4f20]"
            style={{ fontSize: 'clamp(13px,3.2vw,15px)' }}
          >
            🌹 {WEDDING.date} 🌹
          </div>

          {/* Invite text */}
          <p className="mb-7 font-montserrat font-medium uppercase tracking-[4px] text-[#9e800a]"
            style={{ fontSize: 'clamp(9px,2.2vw,11px)' }}>
            joyfully invite you to their wedding
          </p>

          {/* Thin divider */}
          <div className="mx-auto mb-7 h-px w-14 bg-gradient-to-r from-transparent via-gold-main to-transparent" />

          {/* Open button */}
          <button
            id="open-invitation-btn"
            onClick={handleOpen}
            aria-label="Tap to open the invitation"
            className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full
              bg-gradient-to-r from-gold-deep via-gold-main to-gold-deep
              px-9 py-3.5 font-montserrat font-medium uppercase tracking-[2px] text-white
              shadow-[0_8px_32px_rgba(160,120,48,0.55)]
              transition-all duration-200
              hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_14px_40px_rgba(160,120,48,0.75)]
              active:scale-[0.97]"
            style={{ fontSize: 'clamp(12px,3vw,14px)' }}
          >
            {/* Sheen overlay */}
            <span className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
            <span className="animate-pulse-icon text-lg">💌</span>
            Tap to Open
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   MAIN INVITATION
───────────────────────────────────────────────────────── */
function Invitation() {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center gap-7 px-4 py-8 pb-16 animate-fade-up">

      {/* ── Hero Card ── */}
      <Card className="pt-10">
        <p className="tracking-[10px] text-gold-soft/80 mb-1"
          style={{ fontSize: 'clamp(18px,4.5vw,24px)' }}>
          ❧ ✦ ❧
        </p>
        <p className="font-montserrat uppercase tracking-[5px] text-gold-light/85 mb-2"
          style={{ fontSize: 'clamp(9px,2.5vw,11px)' }}>
          Together with their families
        </p>

        <p
          className="font-great-vibes leading-none
            bg-[linear-gradient(160deg,#f5e6c0_0%,#e8c97e_40%,#c9a84c_70%,#e8c97e_100%)]
            bg-clip-text text-transparent"
          style={{ fontSize: 'clamp(58px,15vw,88px)' }}
        >
          {WEDDING.bride.name}
        </p>
        <p className="font-great-vibes text-gold-light"
          style={{ fontSize: 'clamp(32px,8vw,48px)', margin: '-6px 0' }}>
          &amp;
        </p>
        <p
          className="font-great-vibes leading-none
            bg-[linear-gradient(160deg,#f5e6c0_0%,#e8c97e_40%,#c9a84c_70%,#e8c97e_100%)]
            bg-clip-text text-transparent"
          style={{ fontSize: 'clamp(58px,15vw,88px)' }}
        >
          {WEDDING.groom.name}
        </p>

        <GoldDivider />

        <p className="font-cormorant italic text-gold-light leading-relaxed"
          style={{ fontSize: 'clamp(15px,3.8vw,18px)' }}>
          joyfully invite you to celebrate<br />their wedding ceremony
        </p>
      </Card>

      {/* ── Love Quote ── */}
      <Card>
        <p className="font-great-vibes text-gold-soft leading-none mb-2 opacity-50"
          style={{ fontSize: 'clamp(48px,12vw,64px)' }}>
          "
        </p>
        <p className="font-cormorant italic text-gold-light leading-[1.75] mb-4"
          style={{ fontSize: 'clamp(15px,4vw,18px)' }}>
          {WEDDING.quote.text}
        </p>
        <p className="font-montserrat uppercase tracking-[3px] text-gold-soft/75"
          style={{ fontSize: 'clamp(9px,2.2vw,11px)' }}>
          {WEDDING.quote.source}
        </p>
      </Card>

      {/* ── Date & Time ── */}
      <Card id="date-time-card">
        <SectionHeader label="When" title="Date & Time" />
        <div className="grid grid-cols-[1fr_1px_1fr]">
          {/* Date */}
          <div className="px-2 py-2">
            <div style={{ fontSize: 'clamp(22px,5.5vw,28px)' }} className="mb-2">📅</div>
            <p className="font-montserrat uppercase tracking-[3px] text-gold-soft mb-1"
              style={{ fontSize: 'clamp(8px,2vw,10px)' }}>Date</p>
            <p className="font-cormorant font-medium text-gold-light"
              style={{ fontSize: 'clamp(15px,3.8vw,18px)' }}>May 24, 2025</p>
            <p className="font-cormorant italic text-gold-soft"
              style={{ fontSize: 'clamp(12px,3vw,14px)' }}>Saturday</p>
          </div>

          {/* Divider */}
          <div className="bg-gradient-to-b from-transparent via-gold-soft/50 to-transparent my-2" />

          {/* Time */}
          <div className="px-2 py-2">
            <div style={{ fontSize: 'clamp(22px,5.5vw,28px)' }} className="mb-2">⏰</div>
            <p className="font-montserrat uppercase tracking-[3px] text-gold-soft mb-1"
              style={{ fontSize: 'clamp(8px,2vw,10px)' }}>Time</p>
            <p className="font-cormorant font-medium text-gold-light"
              style={{ fontSize: 'clamp(15px,3.8vw,18px)' }}>{WEDDING.time}</p>
            <p className="font-cormorant italic text-gold-soft"
              style={{ fontSize: 'clamp(12px,3vw,14px)' }}>onwards</p>
          </div>
        </div>
      </Card>

      {/* ── Venue ── */}
      <Card id="venue-card">
        <SectionHeader label="Where" title="Venue" />
        <div style={{ fontSize: 'clamp(32px,8vw,40px)' }} className="mb-3">🏛️</div>
        <p className="font-cormorant font-semibold text-gold-light mb-1.5"
          style={{ fontSize: 'clamp(18px,4.8vw,22px)' }}>
          {WEDDING.venue.name}
        </p>
        <p className="font-cormorant italic text-gold-soft leading-relaxed mb-5"
          style={{ fontSize: 'clamp(13px,3.2vw,15px)', whiteSpace: 'pre-line' }}>
          {WEDDING.venue.address}
        </p>
        <a
          href={WEDDING.venue.mapsUrl}
          target="_blank"
          rel="noreferrer"
          id="view-on-map-btn"
          aria-label="View venue on Google Maps"
          className="inline-flex items-center gap-2 rounded-full
            bg-gradient-to-r from-gold-deep to-gold-main
            px-7 py-3 font-montserrat font-medium uppercase tracking-[2px] text-white no-underline
            shadow-[0_6px_24px_rgba(160,120,48,0.5)]
            transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(160,120,48,0.7)]"
          style={{ fontSize: 'clamp(11px,2.8vw,13px)' }}
        >
          📍 View on Map
        </a>
      </Card>

      {/* ── The Couple ── */}
      <Card id="couple-card">
        <SectionHeader label="The Couple" title="Bride & Groom" />
        <div className="grid grid-cols-2 gap-4 max-[400px]:grid-cols-1 mt-2">

          {/* Bride */}
          <div className="rounded-2xl border border-gold-main/22 bg-gold-main/8 px-4 py-5">
            <div style={{ fontSize: 'clamp(30px,8vw,38px)' }} className="mb-2">{WEDDING.bride.avatar}</div>
            <p
              className="font-great-vibes leading-tight mb-1
                bg-[linear-gradient(135deg,#f5e6c0,#c9a84c)] bg-clip-text text-transparent"
              style={{ fontSize: 'clamp(22px,6vw,30px)' }}
            >
              {WEDDING.bride.name}
            </p>
            <p className="font-montserrat uppercase tracking-[2px] text-gold-soft/80 mb-2"
              style={{ fontSize: 'clamp(8px,2vw,10px)' }}>
              {WEDDING.bride.role}
            </p>
            <p className="font-cormorant italic text-gold-light/85 leading-relaxed"
              style={{ fontSize: 'clamp(11px,2.8vw,13px)', whiteSpace: 'pre-line' }}>
              {WEDDING.bride.parents}
            </p>
          </div>

          {/* Groom */}
          <div className="rounded-2xl border border-gold-main/22 bg-gold-main/8 px-4 py-5">
            <div style={{ fontSize: 'clamp(30px,8vw,38px)' }} className="mb-2">{WEDDING.groom.avatar}</div>
            <p
              className="font-great-vibes leading-tight mb-1
                bg-[linear-gradient(135deg,#f5e6c0,#c9a84c)] bg-clip-text text-transparent"
              style={{ fontSize: 'clamp(22px,6vw,30px)' }}
            >
              {WEDDING.groom.name}
            </p>
            <p className="font-montserrat uppercase tracking-[2px] text-gold-soft/80 mb-2"
              style={{ fontSize: 'clamp(8px,2vw,10px)' }}>
              {WEDDING.groom.role}
            </p>
            <p className="font-cormorant italic text-gold-light/85 leading-relaxed"
              style={{ fontSize: 'clamp(11px,2.8vw,13px)', whiteSpace: 'pre-line' }}>
              {WEDDING.groom.parents}
            </p>
          </div>
        </div>
      </Card>

      {/* ── Day's Schedule ── */}
      <Card id="schedule-card">
        <SectionHeader label="Programme" title="Day's Schedule" />
        <ul className="text-left mt-1 divide-y divide-gold-main/15">
          {WEDDING.schedule.map((item, i) => (
            <li key={i} className="flex items-start gap-4 py-3.5">
              {/* Time */}
              <div className="min-w-[68px] shrink-0 text-right">
                <span className="font-cormorant font-medium text-gold-soft whitespace-nowrap"
                  style={{ fontSize: 'clamp(13px,3.2vw,15px)' }}>
                  {item.time}
                </span>
              </div>
              {/* Dot */}
              <div
                className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-gold-light
                  bg-gradient-to-br from-gold-soft to-gold-main
                  shadow-[0_0_8px_rgba(201,168,76,0.6)]"
              />
              {/* Content */}
              <div className="flex-1">
                <p className="font-cormorant font-medium text-gold-light"
                  style={{ fontSize: 'clamp(14px,3.5vw,16px)' }}>
                  {item.event}
                </p>
                <p className="font-montserrat text-gold-soft/90 mt-0.5"
                  style={{ fontSize: 'clamp(10px,2.5vw,12px)', letterSpacing: '0.5px' }}>
                  {item.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      {/* ── RSVP ── */}
      <Card id="rsvp-card">
        <SectionHeader label="Kindly Reply" title="RSVP" />
        <p className="font-cormorant italic text-gold-light leading-relaxed mb-5"
          style={{ fontSize: 'clamp(13px,3.2vw,15px)' }}>
          Please confirm your attendance by<br />
          <strong className="font-semibold not-italic text-gold-soft">{WEDDING.rsvp.deadline}</strong>
        </p>

        <div className="flex flex-col gap-3 mb-6">
          {[
            { icon: '📞', text: WEDDING.rsvp.phone },
            { icon: '💬', text: `${WEDDING.rsvp.whatsapp} (WhatsApp)` },
            { icon: '✉️', text: WEDDING.rsvp.email },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center justify-center gap-2.5 font-montserrat text-gold-light"
              style={{ fontSize: 'clamp(12px,3vw,14px)' }}>
              <span className="text-lg">{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>

        <div
          className="mx-auto inline-block rounded-full border border-gold-main/40
            px-6 py-2 font-montserrat uppercase tracking-[2px] text-gold-soft"
          style={{ fontSize: 'clamp(9px,2.2vw,11px)' }}
        >
          RSVP Deadline: {WEDDING.rsvp.deadline}
        </div>
      </Card>

      {/* ── Closing message ── */}
      <Card>
        <p className="tracking-[10px] text-gold-soft/80"
          style={{ fontSize: 'clamp(18px,4.5vw,24px)' }}>
          ❧ ✦ ❧
        </p>
        <GoldDivider />
        <p className="font-cormorant italic text-gold-light leading-[1.8]"
          style={{ fontSize: 'clamp(14px,3.5vw,17px)' }}>
          We look forward to sharing<br />this joyful day with you.
        </p>
        <p
          className="font-great-vibes text-gold-soft mt-3"
          style={{ fontSize: 'clamp(26px,7vw,34px)' }}
        >
          {WEDDING.bride.name} &amp; {WEDDING.groom.name}
        </p>
        <GoldDivider />
        <p className="tracking-[10px] text-gold-soft/80 mt-0"
          style={{ fontSize: 'clamp(18px,4.5vw,24px)' }}>
          ✦ ✦ ✦
        </p>
      </Card>

      {/* Footer */}
      <p className="font-cormorant italic text-gold-light/40 text-center pb-4"
        style={{ fontSize: 'clamp(12px,3vw,14px)' }}>
        With love &amp; gratitude · {WEDDING.bride.name} &amp; {WEDDING.groom.name} · {new Date().getFullYear()}
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────────────────── */
export default function App() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      {/* Fixed blurred background — always visible */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/wedding_bg.png')" }}
        aria-hidden="true"
      >
        {/* Dark gold overlay + blur */}
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(58,40,10,0.72)] via-[rgba(90,60,10,0.60)] to-[rgba(50,35,8,0.75)] backdrop-blur-sm" />
      </div>

      {/* Envelope cover */}
      {!opened && <EnvelopeCover onOpen={() => setOpened(true)} />}

      {/* Invitation content */}
      {opened && <Invitation />}
    </>
  );
}