"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Language = "vi" | "th" | "en";

type SlideCopy = {
  eyebrow: string;
  country: string;
  title: string;
  description: string;
  action: string;
  language: string;
  fullscreen: string;
  imageAlt: string;
  next: string;
};

const copy: Record<Language, SlideCopy> = {
  vi: {
    eyebrow: "Nhật ký hành trình · Bangkok 2026",
    country: "THÁI LAN",
    title: "Một hành trình.\nNgàn nhịp sống.",
    description: "Từ lớp học đến những con ngõ Bangkok — mỗi hoạt động là một khung hình, mỗi khung hình là một kỷ niệm.",
    action: "Bắt đầu hành trình",
    language: "Chọn ngôn ngữ",
    fullscreen: "Trình chiếu toàn màn hình",
    imageAlt: "Nhóm bạn cùng dùng bữa trong chuyến đi Thái Lan",
    next: "Tiếp theo · Bangkok thức giấc",
  },
  th: {
    eyebrow: "บันทึกการเดินทาง · กรุงเทพฯ 2026",
    country: "ประเทศไทย",
    title: "หนึ่งการเดินทาง\nพันจังหวะชีวิต",
    description: "จากห้องเรียนสู่ตรอกซอกซอยของกรุงเทพฯ ทุกกิจกรรมคือหนึ่งภาพ และทุกภาพคือหนึ่งความทรงจำ",
    action: "เริ่มต้นการเดินทาง",
    language: "เลือกภาษา",
    fullscreen: "นำเสนอแบบเต็มหน้าจอ",
    imageAlt: "กลุ่มเพื่อนรับประทานอาหารร่วมกันระหว่างการเดินทางในประเทศไทย",
    next: "ถัดไป · กรุงเทพฯ ตื่นแล้ว",
  },
  en: {
    eyebrow: "A travel journal · Bangkok 2026",
    country: "THAILAND",
    title: "One journey.\nA thousand rhythms.",
    description: "From classrooms to Bangkok’s backstreets — every activity becomes a frame, and every frame a memory.",
    action: "Begin the journey",
    language: "Choose language",
    fullscreen: "Present in fullscreen",
    imageAlt: "Friends sharing a meal during their journey through Thailand",
    next: "Up next · Bangkok awakens",
  },
};

const languages: { id: Language; label: string; longLabel: string }[] = [
  { id: "vi", label: "VI", longLabel: "Tiếng Việt" },
  { id: "th", label: "ไทย", longLabel: "ภาษาไทย" },
  { id: "en", label: "EN", longLabel: "English" },
];

const htmlLanguage: Record<Language, string> = { vi: "vi", th: "th", en: "en" };

const memoryAlt: Record<Language, Record<"event" | "friends" | "meal" | "passports" | "walk" | "ride", string>> = {
  vi: {
    event: "Cả nhóm chụp ảnh sau hoạt động giao lưu",
    friends: "Những người bạn trong chuyến đi Thái Lan",
    meal: "Cùng nhau dùng bữa và lưu lại một kỷ niệm vui",
    passports: "Những cuốn hộ chiếu và vé máy bay của cả nhóm",
    walk: "Cả nhóm khám phá một con ngõ tại Bangkok",
    ride: "Đạp xe cùng nhau trong một buổi tối tại Thái Lan",
  },
  th: {
    event: "ภาพหมู่หลังจบกิจกรรมแลกเปลี่ยน",
    friends: "เพื่อน ๆ ระหว่างการเดินทางในประเทศไทย",
    meal: "รับประทานอาหารร่วมกันและเก็บความทรงจำที่สนุกสนาน",
    passports: "หนังสือเดินทางและตั๋วเครื่องบินของทุกคน",
    walk: "กลุ่มเพื่อนสำรวจตรอกแห่งหนึ่งในกรุงเทพฯ",
    ride: "ปั่นจักรยานด้วยกันในค่ำคืนหนึ่งที่ประเทศไทย",
  },
  en: {
    event: "The group together after an exchange activity",
    friends: "Friends during their journey through Thailand",
    meal: "Sharing a meal and capturing a joyful memory",
    passports: "The group’s passports and flight tickets",
    walk: "The group exploring a Bangkok backstreet",
    ride: "Cycling together during an evening in Thailand",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("vi");
  const [switching, setSwitching] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const slideRef = useRef<HTMLElement>(null);
  const memoryWallRef = useRef<HTMLDivElement>(null);
  const text = copy[language];
  const alt = memoryAlt[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("thailand-slide-language") as Language | null;
    if (!saved || !(saved in copy)) return;
    const timer = window.setTimeout(() => setLanguage(saved), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLanguage[language];
  }, [language]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = Array.from(memoryWallRef.current?.querySelectorAll("video") ?? []);
    const syncPlayback = () => {
      videos.forEach((video) => {
        if (document.hidden || reduceMotion.matches) {
          video.pause();
        } else {
          void video.play().catch(() => undefined);
        }
      });
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    reduceMotion.addEventListener("change", syncPlayback);
    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
      reduceMotion.removeEventListener("change", syncPlayback);
    };
  }, []);

  const changeLanguage = useCallback((nextLanguage: Language) => {
    if (nextLanguage === language || switching) return;
    setSwitching(true);
    window.setTimeout(() => {
      setLanguage(nextLanguage);
      window.localStorage.setItem("thailand-slide-language", nextLanguage);
      setSwitching(false);
    }, 180);
  }, [language, switching]);

  const previewTransition = useCallback(() => {
    if (transitioning) return;
    setTransitioning(true);
    window.setTimeout(() => setTransitioning(false), 1750);
  }, [transitioning]);

  const enterFullscreen = useCallback(async () => {
    if (!slideRef.current || document.fullscreenElement) return;
    try {
      await slideRef.current.requestFullscreen();
    } catch {
      // Fullscreen can be unavailable in embedded previews; the slide remains usable.
    }
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        previewTransition();
      }
      if (event.key.toLowerCase() === "f") void enterFullscreen();
      if (event.key === "1") changeLanguage("vi");
      if (event.key === "2") changeLanguage("th");
      if (event.key === "3") changeLanguage("en");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [changeLanguage, enterFullscreen, previewTransition]);

  return (
    <main className="presentation-shell">
      <section className="intro-slide" ref={slideRef} aria-label="Thailand — slide 1 of 4">
        <div className="paper-noise" aria-hidden="true" />

        <header className="slide-header">
          <a className="brand" href="#intro" aria-label="Thailand field notes">
            <span className="brand-mark">TH</span>
            <span>FIELD NOTES</span>
          </a>

          <div className="slide-tools">
            <div className="language-switcher" aria-label={text.language}>
              {languages.map((item) => (
                <button
                  className={language === item.id ? "active" : ""}
                  key={item.id}
                  type="button"
                  onClick={() => changeLanguage(item.id)}
                  aria-label={item.longLabel}
                  aria-pressed={language === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button className="fullscreen-button" type="button" onClick={enterFullscreen} aria-label={text.fullscreen} title={text.fullscreen}>
              <span aria-hidden="true">⛶</span>
            </button>
          </div>
        </header>

        <div className={`slide-copy ${switching ? "is-switching" : ""}`} id="intro" aria-live="polite">
          <p className="eyebrow"><span>01</span>{text.eyebrow}</p>
          <p className="country">{text.country}</p>
          <h1>{text.title}</h1>
          <p className="description">{text.description}</p>
          <button className="journey-button" type="button" onClick={previewTransition}>
            <span>{text.action}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div className="memory-wall" ref={memoryWallRef} aria-label="Thailand memories">
          <figure className="memory-frame memory-event">
            <Image src="/images/memory-event.webp" alt={alt.event} fill priority sizes="(max-width: 900px) 48vw, 26vw" />
            <figcaption>TOGETHER · 01</figcaption>
          </figure>

          <div className="memory-video memory-walk">
            <video autoPlay muted loop playsInline preload="metadata" poster="/images/memory-walk-poster.webp" aria-label={alt.walk}>
              <source src="/images/memory-walk.mp4" type="video/mp4" />
            </video>
            <span className="live-label"><i /> IN MOTION</span>
          </div>

          <figure className="memory-frame memory-friends">
            <Image src="/images/memory-friends.webp" alt={alt.friends} fill sizes="(max-width: 900px) 38vw, 18vw" />
          </figure>

          <div className="memory-video memory-ride">
            <video autoPlay muted loop playsInline preload="none" poster="/images/memory-ride-poster.webp" aria-label={alt.ride}>
              <source src="/images/memory-ride.mp4" type="video/mp4" />
            </video>
            <span className="video-index">02</span>
          </div>

          <figure className="memory-frame memory-meal">
            <Image src="/images/memory-meal.webp" alt={alt.meal} fill sizes="(max-width: 900px) 42vw, 21vw" />
            <figcaption>AFTER HOURS</figcaption>
          </figure>

          <figure className="memory-frame memory-passports">
            <Image src="/images/memory-passports.webp" alt={alt.passports} fill sizes="(max-width: 900px) 38vw, 18vw" />
            <figcaption>BKK · ARRIVAL</figcaption>
          </figure>

          <p className="coordinates"><span>13.7563° N</span><span>100.5018° E</span><b>BANGKOK</b></p>
        </div>

        <div className="thai-stamp" aria-hidden="true">
          <span>สวัสดี</span>
          <i />
          <small>SAWASDEE</small>
        </div>

        <nav className="slide-progress" aria-label="Slide progress">
          <span className="current">01</span>
          <span className="track"><i /></span>
          <span>04</span>
        </nav>

        <p className="navigation-hint"><kbd>→</kbd> / <kbd>SPACE</kbd></p>

        <div className={`transition-curtain ${transitioning ? "active" : ""}`} aria-hidden={!transitioning}>
          <span className="curtain-number">02</span>
          <p>{text.next}</p>
        </div>
      </section>
    </main>
  );
}
