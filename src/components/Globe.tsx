import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import ThreeGlobe from "three-globe";
import * as THREE from "three";

/* ─────────────────────────────────────────────
   Country data (capital city coordinates)
   ───────────────────────────────────────────── */
interface CountryInfo {
  key: string;
  lat: number;
  lng: number;
  flag: string;
  color: string;
}

const countries: CountryInfo[] = [
  { key: "cameroon", lat: 3.87, lng: 11.52, flag: "🇨🇲", color: "#00d4ff" },
  { key: "france", lat: 48.86, lng: 2.35, flag: "🇫🇷", color: "#7c3aed" },
  { key: "dubai", lat: 25.2, lng: 55.27, flag: "🇦🇪", color: "#7c3aed" },
  { key: "canada", lat: 45.42, lng: -75.7, flag: "🇨🇦", color: "#7c3aed" },
  { key: "mauritius", lat: -20.16, lng: 57.5, flag: "🇲🇺", color: "#7c3aed" },
  { key: "ivoryCoast", lat: 6.83, lng: -5.29, flag: "🇨🇮", color: "#7c3aed" },
];

// Pre-compute all arcs (Cameroon → each other country) with stable references
const cameroonIdx = countries.findIndex((c) => c.key === "cameroon");
const cameroonData = countries[cameroonIdx];
const arcForCountry = countries.map((c, i) =>
  i === cameroonIdx
    ? null
    : {
        startLat: cameroonData.lat,
        startLng: cameroonData.lng,
        endLat: c.lat,
        endLng: c.lng,
      }
);

const COUNTRIES_GEOJSON =
  "https://raw.githubusercontent.com/vasturiano/three-globe/master/example/datasets/ne_110m_admin_0_countries.geojson";

/* ─────────────────────────────────────────────
   R3F scene: three-globe with hex continents
   ───────────────────────────────────────────── */
function GlobeScene({ revealCount }: { revealCount: number }) {
  const [globe] = useState(
    () => new ThreeGlobe({ animateIn: true, waitForGlobeReady: true })
  );
  const targetRotation = useRef({ x: 0, y: 0 });
  const allRevealed = useRef(false);

  // Update target rotation when a new country is revealed
  useEffect(() => {
    if (revealCount <= 0) return;
    const country = countries[revealCount - 1];
    // Rotate globe so the country's longitude faces the camera
    // Add a small offset so the point isn't dead-center
    targetRotation.current = {
      x: -(country.lat * Math.PI) / 180 * 0.3,
      y: -(country.lng * Math.PI) / 180,
    };
    allRevealed.current = revealCount >= countries.length;
  }, [revealCount]);

  // Initial globe setup — configure everything once
  useEffect(() => {
    // Blue marble texture — tinted darker to match theme
    globe
      .globeImageUrl(
        "//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
      )
      .bumpImageUrl(
        "//unpkg.com/three-globe/example/img/earth-topology.png"
      )
      .showAtmosphere(true)
      .atmosphereColor("#00d4ff")
      .atmosphereAltitude(0.2);

    // Darken the texture to fit the dark theme
    const mat = globe.globeMaterial() as THREE.MeshPhongMaterial;
    mat.color.set("#556b85");
    mat.bumpScale = 10;
    mat.shininess = 15;

    // Country polygon overlay for clear continent shapes
    fetch(COUNTRIES_GEOJSON)
      .then((r) => r.json())
      .then(({ features }) => {
        globe
          .polygonsData(features)
          .polygonCapColor(() => "rgba(0, 212, 255, 0.08)")
          .polygonSideColor(() => "rgba(0, 212, 255, 0.04)")
          .polygonStrokeColor(() => "rgba(0, 212, 255, 0.45)")
          .polygonAltitude(0.006);
      });

    // Configure layers once (styles only, no data yet)
    globe
      .pointLat("lat")
      .pointLng("lng")
      .pointColor("color")
      .pointAltitude(0.06)
      .pointRadius(0.4)
      .pointsTransitionDuration(600);

    globe
      .ringLat("lat")
      .ringLng("lng")
      .ringColor(() => (t: number) => `rgba(0, 212, 255, ${1 - t})`)
      .ringMaxRadius(3)
      .ringPropagationSpeed(2)
      .ringRepeatPeriod(1500);

    globe
      .arcColor(
        () =>
          ["rgba(0, 212, 255, 0.6)", "rgba(124, 58, 237, 0.6)"] as string[]
      )
      .arcAltitudeAutoScale(0.35)
      .arcStroke(0.5)
      .arcDashLength(0.6)
      .arcDashGap(0.3)
      .arcDashAnimateTime(2000)
      .arcsTransitionDuration(0);
  }, [globe]);

  // Only update data arrays on reveal — no config re-calls
  useEffect(() => {
    const revealed = countries.slice(0, revealCount);
    globe.pointsData(revealed);
    globe.ringsData(revealed);
    const visibleArcs = countries
      .slice(0, revealCount)
      .map((_, i) => arcForCountry[i])
      .filter((a): a is NonNullable<typeof a> => a !== null);
    globe.arcsData(visibleArcs);
  }, [globe, revealCount]);

  // Smooth rotation toward target country, then slow drift after all revealed
  useFrame((_, delta) => {
    const speed = 3; // lerp speed
    const dt = Math.min(delta, 0.05); // clamp delta for tab-away safety

    if (allRevealed.current) {
      // Slow continuous drift after all countries are shown
      targetRotation.current.y += dt * 0.08;
    }

    globe.rotation.x += (targetRotation.current.x - globe.rotation.x) * speed * dt;
    globe.rotation.y += (targetRotation.current.y - globe.rotation.y) * speed * dt;
  });

  return (
    <>
      <primitive object={globe} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 3, 5]} intensity={0.8} color="#e2e8f0" />
      <directionalLight
        position={[-5, -2, -3]}
        intensity={0.4}
        color="#00d4ff"
      />
    </>
  );
}

/* ─────────────────────────────────────────────
   Country card with flag
   ───────────────────────────────────────────── */
function CountryCard({
  name,
  flag,
  visible,
}: {
  name: string;
  flag: string;
  visible: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.8, y: 12 }
      }
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="inline-flex items-center gap-2 xs:gap-2.5 rounded-xl border border-white/10 bg-dark-card/80 backdrop-blur-sm px-3 py-2 xs:px-4 xs:py-2.5 sm:px-5 sm:py-3"
    >
      <span className="text-lg xs:text-xl sm:text-2xl leading-none">
        {flag}
      </span>
      <span className="font-body text-[10px] xs:text-xs sm:text-sm font-medium text-text-primary leading-tight">
        {name}
      </span>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Exported section component
   ───────────────────────────────────────────── */
export default function GlobeSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: "-100px" });
  const [revealCount, setRevealCount] = useState(0);

  // Scroll-triggered sequential reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        let count = 0;
        const total = countries.length;
        const interval = setInterval(() => {
          count++;
          setRevealCount(count);
          if (count >= total) clearInterval(interval);
        }, 2000);
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const countryNames = countries.map((c) => t(`globe.countries.${c.key}`));

  return (
    <section
      ref={sectionRef}
      id="globe"
      className="relative py-16 xs:py-20 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-cyan/3 blur-[100px] sm:blur-[150px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={headerRef} className="max-w-2xl mb-8 xs:mb-10 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] xs:text-xs text-cyan tracking-widest uppercase"
          >
            {t("globe.label")}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 sm:mt-4 tracking-tight"
          >
            {t("globe.title1")}{" "}
            <span className="text-gradient-cyan">{t("globe.title2")}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-3 sm:mt-5 text-text-muted text-sm xs:text-base sm:text-lg leading-relaxed"
          >
            {t("globe.description")}
          </motion.p>
        </div>

        {/* Globe + country cards */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* 3D Globe */}
          <div className="relative aspect-square max-w-[280px] xs:max-w-[340px] sm:max-w-[450px] lg:max-w-[500px] mx-auto w-full">
            <Canvas
              camera={{ position: [0, 0, 280], fov: 50 }}
              dpr={[1, 2]}
              gl={{ alpha: true, antialias: true }}
              style={{ background: "transparent" }}
            >
              <GlobeScene revealCount={revealCount} />
            </Canvas>
          </div>

          {/* Country cards with flags */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 xs:gap-2.5 sm:gap-3">
            {countries.map((country, i) => (
              <CountryCard
                key={country.key}
                name={countryNames[i]}
                flag={country.flag}
                visible={i < revealCount}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
