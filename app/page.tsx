"use client";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useInView,
  animate,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const SERVER_LOGO =
  "https://cdn.discordapp.com/icons/1499205079813722252/170e7253297980cbad2365059ee06eba.webp?size=1024";

/** ضع رابط الدعوة هنا */
const DISCORD_INVITE = "https://discord.gg/9S36CjumMA";

const STATS = [
  { label: "الأعضاء", value: 3842 },
  { label: "متصلون الآن", value: 412 },
] as const;

function AnimatedNumber({
  value,
  reduce,
}: {
  value: number;
  reduce: boolean | null;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      setN(value);
      return;
    }
    if (!visible) return;
    const c = animate(0, value, {
      duration: 2.3,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => c.stop();
  }, [visible, value, reduce]);

  return (
    <span ref={ref} className="tabular-nums tracking-tight">
      {n.toLocaleString("ar-EG")}
    </span>
  );
}

function FloatingGlow({
  className,
  delay,
  reduce,
}: {
  className: string;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      className={className}
      animate={
        reduce
          ? undefined
          : {
              y: [0, -24, 0],
              opacity: [0.35, 0.55, 0.35],
              scale: [1, 1.06, 1],
            }
      }
      transition={{
        duration: 7 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

export default function Home() {
  const reduce = useReducedMotion();
  const ownersRef = useRef<HTMLElement | null>(null);
  const statsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.title = "الجلاقة";
  }, []);

  const rx = useSpring(0, { stiffness: 76, damping: 18, mass: 0.45 });
  const ry = useSpring(0, { stiffness: 76, damping: 18, mass: 0.45 });
  const onPointer = useCallback(
    (px: number, py: number) => {
      rx.set(-py * 18);
      ry.set(px * 22);
    },
    [rx, ry]
  );

  const { scrollYProgress: ownersProg } = useScroll({
    target: ownersRef,
    offset: ["start end", "end start"],
  });
  const ownersY = useTransform(ownersProg, (v) =>
    reduce ? 0 : 56 - 112 * v
  );

  const { scrollYProgress: statsProg } = useScroll({
    target: statsRef,
    offset: ["start end", "end start"],
  });
  const statsGlow = useTransform(statsProg, (v) =>
    reduce ? 0 : 72 - 144 * v
  );

  const ease = [0.22, 1, 0.36, 1] as const;
  const t = reduce ? { duration: 0.01 } : { duration: 0.85, ease };

  return (
    <div dir="rtl" lang="ar" className="relative min-h-screen overflow-x-hidden bg-void text-kr-cream">
      <div className="noise fixed inset-0 z-[70] mix-blend-overlay" aria-hidden />
      <div className="pointer-events-none fixed inset-0 z-0 mesh-hero" />
      <div className="pointer-events-none fixed inset-0 z-0 grid-fade opacity-70" />

      <FloatingGlow
        className="pointer-events-none fixed -left-24 top-1/4 z-0 h-80 w-80 rounded-full bg-gradient-to-br from-discord-purple/35 to-transparent blur-3xl"
        delay={0}
        reduce={reduce}
      />
      <FloatingGlow
        className="pointer-events-none fixed -right-16 bottom-1/4 z-0 h-96 w-96 rounded-full bg-gradient-to-tl from-electric/25 to-transparent blur-3xl"
        delay={1.4}
        reduce={reduce}
      />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-void/65 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <motion.span
            className="text-lg font-semibold tracking-tight sm:text-xl"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t}
          >
            الجلاقة
          </motion.span>
          <motion.a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            className="join-glow-pulse rounded-full bg-gradient-to-l from-discord-purple to-apple-blue px-6 py-2.5 text-sm font-semibold text-white"
            whileHover={reduce ? undefined : { scale: 1.04 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
          >
            انضم للديسكورد
          </motion.a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-5 pb-20 pt-28 sm:px-8">
          <motion.p
            className="mb-6 text-center text-xs font-medium uppercase tracking-[0.35em] text-discord-purple-soft"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...t, delay: 0.05 }}
          >
            سيرفر ديسكورد
          </motion.p>
          <motion.h1
            className="text-center text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...t, delay: 0.1 }}
          >
            الجلاقة
          </motion.h1>
          <motion.p
            className="mx-auto mt-5 max-w-lg text-center text-lg leading-relaxed text-text-dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...t, delay: 0.18 }}
          >
            تجربة فاخرة، هدوء يشبه موقع آبل، ومجتمع يبنى على الاحترام والجودة.
          </motion.p>

          <motion.div
            className="relative mt-16 flex w-full max-w-md justify-center sm:max-w-lg"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...t, delay: 0.22 }}
            style={{ perspective: "1100px" }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[min(78vw,22rem)] w-[min(78vw,22rem)] rounded-full bg-gradient-to-b from-discord-purple/45 via-apple-blue/15 to-transparent blur-3xl" />
              <div className="absolute h-[min(65vw,18rem)] w-[min(65vw,18rem)] rounded-full border border-white/[0.07]" />
            </div>

            <motion.div
              className="relative z-10"
              style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                onPointer(
                  (e.clientX - r.left) / r.width - 0.5,
                  (e.clientY - r.top) / r.height - 0.5
                );
              }}
              onPointerLeave={() => {
                rx.set(0);
                ry.set(0);
              }}
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative">
                <div
                  className="absolute -inset-6 rounded-[32%] bg-gradient-to-br from-discord-purple/50 via-transparent to-electric/40 blur-2xl"
                  style={{ transform: "translateZ(-20px)" }}
                />
                <div
                  className="absolute -inset-3 rounded-[30%] bg-discord-purple/30 blur-xl"
                  style={{ transform: "translateZ(-10px)" }}
                />
                <div className="glass-strong relative overflow-hidden rounded-[28%] p-1 shadow-[0_32px_100px_-24px_rgba(88,101,242,0.65)]">
                  <div className="overflow-hidden rounded-[26%] bg-surface-2 ring-1 ring-white/10">
                    <img
                      src={SERVER_LOGO}
                      alt="شعار سيرفر الجلاقة"
                      width={512}
                      height={512}
                      className="aspect-square h-[min(52vw,16rem)] w-[min(52vw,16rem)] object-cover sm:h-64 sm:w-64"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-10 flex flex-col items-center gap-2 text-text-dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <span className="text-[10px] tracking-[0.3em]">مرّر للأسفل</span>
            <motion.span
              className="block h-9 w-px rounded-full bg-gradient-to-b from-discord-purple-soft to-transparent"
              animate={reduce ? undefined : { scaleY: [0.55, 1, 0.55] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </section>

        {/* Owners */}
        <section
          ref={ownersRef}
          className="relative border-t border-white/[0.06] py-24 sm:py-32"
        >
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[min(100vw,48rem)] w-[min(100vw,48rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-discord-purple/12 via-transparent to-apple-blue/10 blur-3xl"
            style={{ y: ownersY }}
          />
          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              className="mx-auto max-w-3xl text-center"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={t}
            >
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                مالكا السيرفر
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-text-dim sm:text-xl">
                <span className="font-semibold text-kr-cream">YAS</span> و{" "}
                <span className="font-semibold text-kr-cream">SHURA</span> —
                من أكرم وأشهر مالكي السيرفرات على الديسكورد؛ قيادة تُحتذى،
                حضور محترم، وإرث أسطوري يُذكر بكل خير.
              </p>
            </motion.div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {(
                [
                  {
                    name: "YAS",
                    text: "ركيزة السيرفر وهدوء الحكم — يجمع الناس ويحفظ الروح الإيجابية للمجتمع.",
                  },
                  {
                    name: "SHURA",
                    text: "صوت الحكمة والتنظيم — يجعل التجربة سلسة كتجربة استخدام منتج فاخر.",
                  },
                ] as const
              ).map((owner, i) => (
                <motion.article
                  key={owner.name}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ ...t, delay: i * 0.1 }}
                  whileHover={
                    reduce
                      ? undefined
                      : { y: -6, transition: { type: "spring", stiffness: 280, damping: 22 } }
                  }
                  className="glass rounded-3xl p-8 text-center shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-discord-purple-soft">
                    مالك
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                    {owner.name}
                  </h3>
                  <p className="mt-4 leading-relaxed text-text-dim">{owner.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section
          id="stats"
          ref={statsRef}
          className="relative border-t border-white/[0.06] py-24 sm:py-32"
        >
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-discord-purple/50 to-transparent"
            style={{ y: statsGlow }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
            <motion.h2
              className="text-center text-3xl font-bold tracking-tight sm:text-4xl"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={t}
            >
              أرقام حية
            </motion.h2>
            <p className="mx-auto mt-3 max-w-md text-center text-text-dim">
              يتحرك العدّ عند ظهور القسم — لحظة سينمائية كعروض آبل.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ ...t, delay: i * 0.08 }}
                  className="glass-strong rounded-3xl px-8 py-10 text-center"
                >
                  <p className="text-sm font-medium text-text-dim">{s.label}</p>
                  <p className="mt-4 text-5xl font-bold tabular-nums text-kr-cream sm:text-6xl">
                    <AnimatedNumber value={s.value} reduce={reduce} />
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-28 sm:py-36">
          <motion.div
            className="mx-auto max-w-2xl px-5 text-center sm:px-8"
            initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={t}
          >
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-elevated/90 to-void p-10 sm:p-14">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                انضم إلى الجلاقة
              </h2>
              <p className="mx-auto mt-4 max-w-md text-text-dim">
                خطوة واحدة تفصلك عن مجتمع يجمع الفخامة والبساطة.
              </p>
              <motion.a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noopener noreferrer"
                className="join-glow-pulse mt-10 inline-flex min-w-[220px] items-center justify-center rounded-full bg-gradient-to-l from-discord-purple via-discord-purple to-apple-blue px-10 py-4 text-base font-bold text-white"
                whileHover={reduce ? undefined : { scale: 1.05 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
              >
                انضم عبر الديسكورد
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-10 text-center text-sm text-text-dim">
        الجلاقة — مجتمع ديسكورد
      </footer>
    </div>
  );
}
