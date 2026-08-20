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
    description: "Đi để học hỏi, kết nối và nhìn thế giới bằng một góc nhìn mới.",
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
    description: "ออกเดินทางเพื่อเรียนรู้ เชื่อมโยง และมองโลกผ่านมุมมองใหม่",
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
    description: "A story of learning, connection, and seeing the world from a new angle.",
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

export default function Home() {
  const [language, setLanguage] = useState<Language>("vi");
  const [switching, setSwitching] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const slideRef = useRef<HTMLElement>(null);
  const text = copy[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("thailand-slide-language") as Language | null;
    if (!saved || !(saved in copy)) return;
    const timer = window.setTimeout(() => setLanguage(saved), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLanguage[language];
  }, [language]);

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
    window.setTimeout(() => setTransitioning(false), 1550);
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

        <figure className="hero-frame">
          <Image
            src="/images/intro-friends.webp"
            alt={text.imageAlt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 52vw"
          />
          <figcaption>
            <span>13.7563° N</span>
            <span>100.5018° E</span>
            <b>BANGKOK</b>
          </figcaption>
        </figure>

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
