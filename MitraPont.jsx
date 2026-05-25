import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpDown, Star, Shield, Zap, ChevronRight, MapPin, Navigation, Users, TrendingDown, Award, Globe } from "lucide-react";

const GOLD = "#C9A84C";
const GOLD_LIGHT = "#F0D080";
const GOLD_DIM = "#7A6030";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: #080A0E;
    color: #E8E0D0;
    font-family: 'Outfit', sans-serif;
    overflow-x: hidden;
  }

  :root {
    --gold: #C9A84C;
    --gold-light: #F0D080;
    --gold-dim: #3D2E10;
    --obsidian: #080A0E;
    --obsidian-2: #0F1218;
    --obsidian-3: #161B24;
    --obsidian-4: #1E2530;
    --text: #E8E0D0;
    --text-muted: #8A8070;
    --glass: rgba(255,255,255,0.03);
    --glass-border: rgba(201,168,76,0.15);
  }

  .playfair { font-family: 'Playfair Display', serif; }

  .glass {
    background: rgba(255,255,255,0.03);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(201,168,76,0.12);
  }

  .gold-text {
    background: linear-gradient(135deg, #C9A84C 0%, #F0D080 50%, #C9A84C 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .glow-gold {
    box-shadow: 0 0 30px rgba(201,168,76,0.2), 0 0 60px rgba(201,168,76,0.05);
  }

  .radar-ring {
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(201,168,76,0.4);
    animation: radarPulse 2s ease-out infinite;
  }

  @keyframes radarPulse {
    0% { transform: scale(0.3); opacity: 1; }
    100% { transform: scale(2.5); opacity: 0; }
  }

  .noise-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  }

  .star-field {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }

  .star {
    position: absolute;
    background: white;
    border-radius: 50%;
    animation: twinkle var(--dur) ease-in-out infinite;
  }

  @keyframes twinkle {
    0%, 100% { opacity: var(--min-op); }
    50% { opacity: var(--max-op); }
  }

  .separator {
    width: 60px;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    margin: 0 auto;
  }

  .hero-line {
    position: absolute;
    background: linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent);
    height: 1px;
    width: 100%;
    pointer-events: none;
  }

  input, select {
    background: rgba(255,255,255,0.04) !important;
    border: 1px solid rgba(201,168,76,0.2) !important;
    color: #E8E0D0 !important;
    border-radius: 10px !important;
    padding: 12px 16px !important;
    font-family: 'Outfit', sans-serif !important;
    font-size: 14px !important;
    outline: none !important;
    width: 100% !important;
    transition: border-color 0.2s !important;
  }

  input:focus {
    border-color: rgba(201,168,76,0.5) !important;
  }

  input::placeholder {
    color: #5A5040 !important;
  }

  .scroll-hidden { opacity: 0; transform: translateY(30px); }
  .scroll-visible { opacity: 1; transform: translateY(0); transition: all 0.7s ease; }
`;

function StarField() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.5 + 0.5,
    dur: Math.random() * 4 + 2,
    minOp: Math.random() * 0.1 + 0.05,
    maxOp: Math.random() * 0.4 + 0.2,
  }));

  return (
    <div className="star-field">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            "--dur": `${s.dur}s`,
            "--min-op": s.minOp,
            "--max-op": s.maxOp,
          }}
        />
      ))}
    </div>
  );
}

function ScrollReveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: "0 5%",
        height: 72,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(8,10,14,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "none",
        transition: "all 0.4s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A84C, #7A6030)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 700, color: "#080A0E",
        }}>M</div>
        <span className="playfair" style={{ fontSize: 20, letterSpacing: 1 }}>
          <span className="gold-text">Mitra</span>
          <span style={{ color: "#E8E0D0" }}>Pont</span>
        </span>
      </div>

      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {["Features", "How It Works", "Pricing"].map(item => (
          <span key={item} style={{ fontSize: 13, color: "#8A8070", cursor: "pointer", letterSpacing: 0.5, transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = GOLD}
            onMouseLeave={e => e.target.style.color = "#8A8070"}
          >{item}</span>
        ))}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: "linear-gradient(135deg, #C9A84C, #A07828)",
            color: "#080A0E", border: "none", borderRadius: 8,
            padding: "9px 20px", fontSize: 13, fontWeight: 600,
            fontFamily: "'Outfit', sans-serif", cursor: "pointer", letterSpacing: 0.4,
          }}
        >Get Early Access</motion.button>
      </div>
    </motion.nav>
  );
}

function HeroSection({ onScrollToBook }) {
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "100px 5% 60px" }}>
      <StarField />

      {/* Ambient glow orbs */}
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "15%", right: "8%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ position: "absolute", top: "38%", left: 0, right: 0 }} className="hero-line" />

      <div style={{ textAlign: "center", maxWidth: 780, position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 40, padding: "6px 16px", marginBottom: 32 }}
        >
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: GOLD, animation: "twinkle 2s ease-in-out infinite", "--dur": "2s", "--min-op": 0.4, "--max-op": 1 }} />
          <span style={{ fontSize: 12, color: GOLD, letterSpacing: 1.5, fontWeight: 500 }}>NOW LAUNCHING IN JAIPUR</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="playfair"
          style={{ fontSize: "clamp(42px, 6vw, 78px)", lineHeight: 1.1, marginBottom: 16, letterSpacing: -1 }}
        >
          <span style={{ color: "#E8E0D0" }}>The Ride That</span><br />
          <span className="gold-text" style={{ fontStyle: "italic" }}>Bridges </span>
          <span style={{ color: "#E8E0D0" }}>Savings</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          style={{ fontSize: 15, color: "#8A8070", letterSpacing: 2, marginBottom: 28, fontWeight: 300 }}
        >LE BRIDGE À L'ÉCONOMIE</motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{ fontSize: 17, color: "#B0A090", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 48px" }}
        >
          MitraPont matches you with a driver already on your route — so you pay <em style={{ color: GOLD }}>up to 60% less</em> than Uber or Rapido. No compromise on quality. Only on cost.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(201,168,76,0.35)" }}
            whileTap={{ scale: 0.97 }}
            onClick={onScrollToBook}
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #A07828 100%)",
              color: "#080A0E", border: "none", borderRadius: 12, padding: "15px 36px",
              fontSize: 15, fontWeight: 600, fontFamily: "'Outfit', sans-serif", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8, letterSpacing: 0.3,
            }}
          >
            Book Your First Ride <ChevronRight size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03, borderColor: "rgba(201,168,76,0.5)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: "transparent", color: "#E8E0D0",
              border: "1px solid rgba(201,168,76,0.25)", borderRadius: 12, padding: "15px 36px",
              fontSize: 15, fontWeight: 400, fontFamily: "'Outfit', sans-serif", cursor: "pointer",
              transition: "border-color 0.2s",
            }}
          >
            See How It Works
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 64, flexWrap: "wrap" }}
        >
          {[["60%", "Cheaper than Uber"], ["4.9★", "Avg. Driver Rating"], ["3 min", "Avg. Pickup Time"]].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div className="playfair gold-text" style={{ fontSize: 28, fontWeight: 700 }}>{val}</div>
              <div style={{ fontSize: 12, color: "#5A5040", letterSpacing: 0.5, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PriceMatrix() {
  const [isPool, setIsPool] = useState(true);
  const [selected, setSelected] = useState(1);

  const rides = [
    { name: "Mini Pool", icon: "🚗", poolPrice: 89, soloPrice: 139, uberPrice: 149, rapidoPrice: 130, eta: "4 min", seats: 3 },
    { name: "Share Ride", icon: "🚐", poolPrice: 59, soloPrice: 99, uberPrice: 149, rapidoPrice: 110, eta: "6 min", seats: 4, featured: true },
    { name: "Moto Pool", icon: "🛵", poolPrice: 39, soloPrice: 69, uberPrice: 75, rapidoPrice: 75, eta: "3 min", seats: 1 },
  ];

  return (
    <section style={{ padding: "100px 5%", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <ScrollReveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontSize: 11, letterSpacing: 3, color: GOLD, marginBottom: 12, fontWeight: 500 }}>FARE INTELLIGENCE</p>
            <h2 className="playfair" style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 16 }}>
              <span className="gold-text">Always</span> the Smarter Price
            </h2>
            <div className="separator" style={{ marginBottom: 24 }} />
            <p style={{ color: "#8A8070", fontSize: 15, maxWidth: 440, margin: "0 auto" }}>Every fare is calculated against live competitor pricing. You always win.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 48 }}>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 40, padding: 4, display: "flex", gap: 4 }}>
              {["Pool & Share", "Solo"].map((label, i) => (
                <motion.button
                  key={label}
                  onClick={() => setIsPool(i === 0)}
                  animate={{ background: (i === 0) === isPool ? "linear-gradient(135deg, #C9A84C, #A07828)" : "transparent" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  style={{
                    border: "none", borderRadius: 36, padding: "9px 22px",
                    color: (i === 0) === isPool ? "#080A0E" : "#8A8070",
                    fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 500,
                    cursor: "pointer", letterSpacing: 0.3,
                  }}
                >{label}</motion.button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {rides.map((ride, i) => {
            const price = isPool ? ride.poolPrice : ride.soloPrice;
            const compPrice = Math.min(ride.uberPrice, ride.rapidoPrice);
            const save = compPrice - price;

            return (
              <ScrollReveal key={ride.name} delay={i * 0.12}>
                <motion.div
                  onClick={() => setSelected(i)}
                  whileHover={{ y: -6, boxShadow: ride.featured ? "0 20px 60px rgba(201,168,76,0.2)" : "0 20px 40px rgba(0,0,0,0.4)" }}
                  style={{
                    background: selected === i ? "rgba(201,168,76,0.06)" : "rgba(255,255,255,0.025)",
                    border: selected === i ? "1px solid rgba(201,168,76,0.4)" : ride.featured ? "1px solid rgba(201,168,76,0.2)" : "1px solid rgba(255,255,255,0.07)",
                    borderRadius: 20, padding: "28px 24px", cursor: "pointer", position: "relative",
                    transition: "background 0.3s, border-color 0.3s",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  {ride.featured && (
                    <div style={{ position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #C9A84C, #A07828)", color: "#080A0E", fontSize: 10, fontWeight: 700, padding: "4px 14px", borderRadius: "0 0 8px 8px", letterSpacing: 1 }}>MOST POPULAR</div>
                  )}

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                    <div>
                      <div style={{ fontSize: 28, marginBottom: 6 }}>{ride.icon}</div>
                      <div style={{ fontSize: 16, fontWeight: 500, color: "#E8E0D0" }}>{ride.name}</div>
                      <div style={{ fontSize: 12, color: "#5A5040", marginTop: 2 }}>{ride.eta} · {ride.seats} seat{ride.seats > 1 ? "s" : ""}</div>
                    </div>
                    {selected === i && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: 24, height: 24, borderRadius: "50%", background: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#080A0E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </motion.div>
                    )}
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <motion.div
                      key={price}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="playfair gold-text"
                      style={{ fontSize: 44, fontWeight: 700, lineHeight: 1 }}
                    >₹{price}</motion.div>
                    <div style={{ fontSize: 11, color: "#5A5040", marginTop: 4 }}>{isPool ? "shared fare" : "solo fare"}</div>
                  </div>

                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
                    <div style={{ fontSize: 12, color: "#5A5040", marginBottom: 8 }}>Competitor pricing</div>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <div style={{ width: 18, height: 18, borderRadius: 4, background: "#276EF1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "white" }}>U</div>
                        <span style={{ fontSize: 13, color: "#E04040", textDecoration: "line-through" }}>₹{ride.uberPrice}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <div style={{ width: 18, height: 18, borderRadius: 4, background: "#FF6B00", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "white" }}>R</div>
                        <span style={{ fontSize: 13, color: "#E04040", textDecoration: "line-through" }}>₹{ride.rapidoPrice}</span>
                      </div>
                    </div>
                  </div>

                  {save > 0 && (
                    <motion.div
                      key={save}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      style={{ marginTop: 14, background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 8, padding: "6px 12px", display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <TrendingDown size={13} color={GOLD} />
                      <span style={{ fontSize: 12, color: GOLD, fontWeight: 500 }}>You save ₹{save} per ride</span>
                    </motion.div>
                  )}
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BookingFlow() {
  const [from, setFrom] = useState("Malviya Nagar, Jaipur");
  const [to, setTo] = useState("Vaishali Nagar, Jaipur");
  const [swapped, setSwapped] = useState(false);
  const [step, setStep] = useState("idle"); // idle | searching | matched

  function handleSwap() {
    setSwapped(s => !s);
    const temp = from;
    setFrom(to);
    setTo(temp);
  }

  function handleBook() {
    setStep("searching");
    setTimeout(() => setStep("matched"), 3200);
  }

  return (
    <section id="book" style={{ padding: "100px 5%", position: "relative" }}>
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
        <ScrollReveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 11, letterSpacing: 3, color: GOLD, marginBottom: 12, fontWeight: 500 }}>BOOK YOUR MITRA</p>
            <h2 className="playfair" style={{ fontSize: "clamp(28px, 4vw, 46px)", marginBottom: 12 }}>
              Find Your <span className="gold-text" style={{ fontStyle: "italic" }}>Mitra</span>
            </h2>
            <div className="separator" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <AnimatePresence mode="wait">
            {step === "idle" && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(201,168,76,0.15)",
                  borderRadius: 20, padding: "32px 28px",
                  backdropFilter: "blur(20px)",
                }}
              >
                <div style={{ position: "relative", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#1B9E6E", flexShrink: 0 }} />
                    <input value={from} onChange={e => setFrom(e.target.value)} placeholder="Pickup location" />
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ width: 1, height: 18, background: "rgba(201,168,76,0.2)", marginLeft: 4.5 }} />
                    <motion.button
                      onClick={handleSwap}
                      animate={{ rotate: swapped ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      style={{
                        width: 34, height: 34, borderRadius: "50%",
                        background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)",
                        display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                      }}
                    >
                      <ArrowUpDown size={14} color={GOLD} />
                    </motion.button>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#D85A30", flexShrink: 0 }} />
                    <input value={to} onChange={e => setTo(e.target.value)} placeholder="Destination" />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "20px 0" }}>
                  {["Share Ride — ₹59", "Mini Pool — ₹89", "Moto Pool — ₹39", "Solo — ₹99"].map((opt, i) => (
                    <motion.div
                      key={opt}
                      whileHover={{ borderColor: "rgba(201,168,76,0.4)", background: "rgba(201,168,76,0.04)" }}
                      style={{
                        border: i === 0 ? "1px solid rgba(201,168,76,0.4)" : "1px solid rgba(255,255,255,0.07)",
                        background: i === 0 ? "rgba(201,168,76,0.06)" : "rgba(255,255,255,0.02)",
                        borderRadius: 10, padding: "10px 12px", cursor: "pointer",
                        fontSize: 13, color: i === 0 ? GOLD : "#8A8070",
                        transition: "all 0.2s",
                      }}
                    >{opt}</motion.div>
                  ))}
                </div>

                <div style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 10, padding: "10px 14px", marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: "#8A8070" }}>vs Rapido/Uber</span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ color: "#E04040", textDecoration: "line-through", fontSize: 14 }}>₹110</span>
                    <span style={{ color: GOLD, fontWeight: 600, fontSize: 15, fontFamily: "'Playfair Display', serif" }}>₹59</span>
                    <span style={{ background: "rgba(201,168,76,0.15)", color: GOLD, fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: 500 }}>SAVE ₹51</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 40px rgba(201,168,76,0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBook}
                  style={{
                    width: "100%", height: 52,
                    background: "linear-gradient(135deg, #C9A84C 0%, #A07828 100%)",
                    border: "none", borderRadius: 14,
                    color: "#080A0E", fontSize: 15, fontWeight: 600,
                    fontFamily: "'Outfit', sans-serif", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                    letterSpacing: 0.3,
                  }}
                >
                  Find My Mitra <ChevronRight size={16} />
                </motion.button>
              </motion.div>
            )}

            {step === "searching" && (
              <motion.div
                key="searching"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(201,168,76,0.15)",
                  borderRadius: 20, padding: "60px 28px",
                  backdropFilter: "blur(20px)",
                  textAlign: "center",
                  minHeight: 340,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  position: "relative", overflow: "hidden",
                }}
              >
                <div style={{ position: "relative", width: 100, height: 100, marginBottom: 32 }}>
                  {[1, 2, 3, 4].map(i => (
                    <div
                      key={i}
                      className="radar-ring"
                      style={{
                        width: "100%", height: "100%",
                        top: 0, left: 0,
                        animationDelay: `${i * 0.5}s`,
                      }}
                    />
                  ))}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "radial-gradient(circle, rgba(201,168,76,0.3) 0%, rgba(201,168,76,0.05) 70%)",
                    borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Navigation size={24} color={GOLD} />
                    </motion.div>
                  </div>
                </div>
                <p className="playfair" style={{ fontSize: 22, color: "#E8E0D0", marginBottom: 8 }}>Finding your Mitra...</p>
                <p style={{ fontSize: 13, color: "#5A5040" }}>Scanning 48 drivers in your area</p>
                <div style={{ display: "flex", gap: 6, marginTop: 24 }}>
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
                      style={{ width: 6, height: 6, borderRadius: "50%", background: GOLD }}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {step === "matched" && (
              <motion.div
                key="matched"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: 20, padding: "28px",
                  backdropFilter: "blur(20px)",
                  boxShadow: "0 0 60px rgba(201,168,76,0.1)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1B9E6E" }} />
                  <span style={{ fontSize: 13, color: "#1B9E6E", fontWeight: 500 }}>Mitra Found · Arriving in 4 min</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: "50%",
                    background: "linear-gradient(135deg, rgba(201,168,76,0.3), rgba(201,168,76,0.1))",
                    border: "2px solid rgba(201,168,76,0.4)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, fontWeight: 700, color: GOLD,
                    fontFamily: "'Playfair Display', serif",
                  }}>RK</div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 500, color: "#E8E0D0" }}>Rajesh Kumar</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 3 }}>
                      {[...Array(5)].map((_, i) => <Star key={i} size={11} fill={GOLD} color={GOLD} />)}
                      <span style={{ fontSize: 12, color: "#8A8070", marginLeft: 4 }}>4.9 · 1,247 trips</span>
                    </div>
                    <div style={{ fontSize: 12, color: "#5A5040", marginTop: 2 }}>Suzuki Alto · <span style={{ color: GOLD }}>RJ 14 AB 4521</span></div>
                  </div>
                </div>

                <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: "14px 16px", marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: "#5A5040", marginBottom: 10, letterSpacing: 0.5 }}>YOUR ROUTE</div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1B9E6E" }} />
                      <div style={{ width: 1, flex: 1, background: "rgba(201,168,76,0.15)", margin: "3px 0" }} />
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#D85A30" }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: "#E8E0D0", marginBottom: 12 }}>{from}</div>
                      <div style={{ fontSize: 13, color: "#E8E0D0" }}>{to}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 11, color: "#5A5040" }}>~22 min</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: GOLD }}>AK</div>
                  <div style={{ fontSize: 12, color: "#8A8070" }}>Arjun K. <span style={{ color: "#5A5040" }}>is also riding · boards at Tonk Rd</span></div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
                  {[["₹59", "Your fare"], ["4 min", "ETA"], ["22 min", "Trip"]].map(([v, k]) => (
                    <div key={k} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "12px 0", textAlign: "center" }}>
                      <div className="playfair" style={{ fontSize: 18, color: GOLD }}>{v}</div>
                      <div style={{ fontSize: 10, color: "#5A5040", marginTop: 2 }}>{k}</div>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep("idle")}
                  style={{
                    width: "100%", height: 44,
                    background: "transparent", border: "1px solid rgba(201,168,76,0.25)",
                    borderRadius: 12, color: "#8A8070", fontSize: 13,
                    fontFamily: "'Outfit', sans-serif", cursor: "pointer",
                  }}
                >← Book Another Ride</motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: <TrendingDown size={20} color={GOLD} />, title: "Dynamic Savings Engine", desc: "Real-time competitor price tracking ensures you always pay the optimal fare. Never overpay again." },
    { icon: <Shield size={20} color={GOLD} />, title: "Verified Mitraas", desc: "Every driver is background-checked, rated, and monitored. Your safety is non-negotiable." },
    { icon: <Users size={20} color={GOLD} />, title: "Intelligent Matching", desc: "Our algorithm finds riders on your exact route — not just your general direction." },
    { icon: <Zap size={20} color={GOLD} />, title: "3-Minute Guarantee", desc: "If your Mitra doesn't arrive in 3 minutes, your next ride is free. No questions asked." },
    { icon: <Globe size={20} color={GOLD} />, title: "City-Wide Coverage", desc: "Covering all 200+ zones across Jaipur, expanding to Delhi and Mumbai in Q2." },
    { icon: <Award size={20} color={GOLD} />, title: "Loyalty Rewards", desc: "Every rupee saved earns MitraCoins. Redeem for free rides, upgrades, and exclusive perks." },
  ];

  return (
    <section style={{ padding: "100px 5%", background: "rgba(255,255,255,0.01)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <ScrollReveal>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 11, letterSpacing: 3, color: GOLD, marginBottom: 12, fontWeight: 500 }}>ENGINEERED DIFFERENTLY</p>
            <h2 className="playfair" style={{ fontSize: "clamp(30px, 4vw, 50px)", marginBottom: 16 }}>
              Why Riders <span className="gold-text" style={{ fontStyle: "italic" }}>Choose</span> MitraPont
            </h2>
            <div className="separator" />
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4, borderColor: "rgba(201,168,76,0.3)" }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 16, padding: "24px",
                  backdropFilter: "blur(10px)",
                  transition: "border-color 0.3s",
                }}
              >
                <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>{f.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: "#E8E0D0", marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "#5A5040", lineHeight: 1.7 }}>{f.desc}</div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "60px 5% 40px", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div className="playfair" style={{ fontSize: 22, marginBottom: 6 }}>
            <span className="gold-text">Mitra</span><span style={{ color: "#E8E0D0" }}>Pont</span>
          </div>
          <div style={{ fontSize: 11, color: "#3A3020", letterSpacing: 2 }}>LE BRIDGE À L'ÉCONOMIE</div>
        </div>
        <div style={{ fontSize: 12, color: "#3A3020" }}>© 2025 MitraPont Technologies. All rights reserved.</div>
      </div>
    </footer>
  );
}

export default function MitraPont() {
  const bookRef = useRef(null);

  function scrollToBook() {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <style>{styles}</style>
      <div className="noise-overlay" />
      <Navbar />
      <HeroSection onScrollToBook={scrollToBook} />
      <PriceMatrix />
      <Features />
      <BookingFlow />
      <Footer />
    </>
  );
}
