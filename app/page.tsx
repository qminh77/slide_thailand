"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Language = "vi" | "th" | "en";
type StoryStageId = "observe" | "understand" | "connect" | "apply";
type LocalizedText = Record<Language, string>;

type GalleryItem = {
  id: string;
  kind: "image" | "video";
  src: string;
  poster?: string;
  label: string;
  caption: LocalizedText;
};

type SlideCopy = {
  eyebrow: string;
  country: string;
  title: string;
  description: string;
  action: string;
  language: string;
  fullscreen: string;
  next: string;
  galleryTitle: string;
  galleryHint: string;
  close: string;
  previous: string;
  nextMedia: string;
};

type StoryStage = {
  id: StoryStageId;
  number: string;
  label: string;
  kicker: string;
  title: string;
  body: string;
  cue: string;
};

const copy: Record<Language, SlideCopy> = {
  vi: {
    eyebrow: "Nhật ký hành trình · Bangkok 2026",
    country: "THÁI LAN",
    title: "Một hành trình.\nNgàn nhịp sống.",
    description: "Học hỏi, khám phá và lớn lên cùng nhau — được kể lại qua những khoảnh khắc thật nhất.",
    action: "Xem 11 khoảnh khắc",
    language: "Chọn ngôn ngữ",
    fullscreen: "Trình chiếu toàn màn hình",
    next: "Tiếp theo · Chuyện đi nhầm làn",
    galleryTitle: "11 KHOẢNH KHẮC",
    galleryHint: "Chạm vào ảnh để xem câu chuyện",
    close: "Đóng thư viện",
    previous: "Khoảnh khắc trước",
    nextMedia: "Khoảnh khắc tiếp theo",
  },
  th: {
    eyebrow: "บันทึกการเดินทาง · กรุงเทพฯ 2026",
    country: "ประเทศไทย",
    title: "หนึ่งการเดินทาง\nพันจังหวะชีวิต",
    description: "เรียนรู้ ออกสำรวจ และเติบโตไปด้วยกัน — ผ่านช่วงเวลาจริงที่เราอยากจดจำ",
    action: "ชม 11 ช่วงเวลา",
    language: "เลือกภาษา",
    fullscreen: "นำเสนอแบบเต็มหน้าจอ",
    next: "ถัดไป · เรื่องราวเมื่อปั่นผิดเลน",
    galleryTitle: "11 ช่วงเวลา",
    galleryHint: "แตะภาพเพื่อเปิดเรื่องราว",
    close: "ปิดแกลเลอรี",
    previous: "ช่วงเวลาก่อนหน้า",
    nextMedia: "ช่วงเวลาถัดไป",
  },
  en: {
    eyebrow: "A travel journal · Bangkok 2026",
    country: "THAILAND",
    title: "One journey.\nA thousand rhythms.",
    description: "Learning, exploring and growing together — told through the moments that felt most real.",
    action: "Explore 11 moments",
    language: "Choose language",
    fullscreen: "Present in fullscreen",
    next: "Up next · The wrong-lane story",
    galleryTitle: "11 MOMENTS",
    galleryHint: "Tap a frame to open its story",
    close: "Close gallery",
    previous: "Previous moment",
    nextMedia: "Next moment",
  },
};

const galleryItems: GalleryItem[] = [
  {
    id: "alley",
    kind: "video",
    src: "/images/memory-walk.mp4",
    poster: "/images/memory-walk-poster.webp",
    label: "BKK · 01",
    caption: { vi: "Đi sâu vào Bangkok, nơi mỗi con ngõ đều có một nhịp sống riêng.", th: "เดินลึกเข้าไปในกรุงเทพฯ ที่ทุกตรอกมีจังหวะชีวิตของตัวเอง", en: "Into Bangkok, where every alley moves to its own rhythm." },
  },
  {
    id: "crowd",
    kind: "image",
    src: "/images/memory-crowd.webp",
    label: "TOGETHER · 02",
    caption: { vi: "Một tập thể, nhiều câu chuyện — và một khung hình thật đông vui.", th: "ผู้คนมากมาย หลายเรื่องราว ในภาพเดียวที่เต็มไปด้วยความสุข", en: "One community, many stories, captured in one joyful frame." },
  },
  {
    id: "stage",
    kind: "image",
    src: "/images/memory-stage.webp",
    label: "LEARN · 03",
    caption: { vi: "Những giờ học mới, trong một không gian và nền văn hóa mới.", th: "บทเรียนใหม่ ในพื้นที่และวัฒนธรรมใหม่", en: "New lessons, inside a new place and culture." },
  },
  {
    id: "arrival",
    kind: "image",
    src: "/images/memory-passport-stack.webp",
    label: "ARRIVAL · 04",
    caption: { vi: "Những con dấu đầu tiên mở ra một hành trình còn rất nhiều điều phía trước.", th: "ตราประทับแรก เปิดการเดินทางที่ยังมีอีกมากให้ค้นพบ", en: "The first stamps opened a journey with so much still ahead." },
  },
  {
    id: "exchange",
    kind: "image",
    src: "/images/memory-event.webp",
    label: "AFTER HOURS · 05",
    caption: { vi: "Sau mỗi hoạt động là một lần chúng tôi hiểu nhau hơn.", th: "หลังทุกกิจกรรม เราเข้าใจกันมากขึ้นอีกนิด", en: "After every activity, we understood one another a little more." },
  },
  {
    id: "ride",
    kind: "video",
    src: "/images/memory-ride.mp4",
    poster: "/images/memory-ride-poster.webp",
    label: "IN MOTION · 06",
    caption: { vi: "Bangkok về đêm — đẹp, lạ, và có một làn đường phải nhớ.", th: "กรุงเทพฯ ยามค่ำคืน — สวย แปลกใหม่ และมีเลนหนึ่งที่ต้องจดจำ", en: "Bangkok after dark — beautiful, unfamiliar, and one lane to remember." },
  },
  {
    id: "meal",
    kind: "image",
    src: "/images/memory-meal.webp",
    label: "TASTE · 07",
    caption: { vi: "Một bữa ăn giản dị trở thành cuộc trò chuyện đáng nhớ.", th: "มื้ออาหารธรรมดา กลายเป็นบทสนทนาที่น่าจดจำ", en: "A simple meal became a conversation worth remembering." },
  },
  {
    id: "van",
    kind: "image",
    src: "/images/memory-van-team.webp",
    label: "FRIENDS · 08",
    caption: { vi: "Đi đâu không quan trọng bằng việc chúng tôi đã đi cùng nhau.", th: "จุดหมายไม่สำคัญเท่ากับการที่เราได้เดินทางไปด้วยกัน", en: "The destination mattered less than travelling there together." },
  },
  {
    id: "rooftop",
    kind: "image",
    src: "/images/memory-rooftop.webp",
    label: "PLAY · 09",
    caption: { vi: "Một phút tinh nghịch giữa lịch trình nghiêm túc.", th: "ช่วงเวลาซุกซนเล็ก ๆ ระหว่างตารางที่จริงจัง", en: "A playful minute in the middle of a serious schedule." },
  },
  {
    id: "friends",
    kind: "image",
    src: "/images/memory-friends.webp",
    label: "FUN · 10",
    caption: { vi: "Những khoảnh khắc không cần sắp đặt thường ở lại lâu nhất.", th: "ช่วงเวลาที่ไม่ได้จัดฉาก มักอยู่ในความทรงจำนานที่สุด", en: "The unplanned moments are often the ones that stay longest." },
  },
  {
    id: "connect",
    kind: "image",
    src: "/images/memory-passports.webp",
    label: "CONNECT · 11",
    caption: { vi: "Những người bạn mới khiến một nơi xa lạ trở nên gần gũi.", th: "เพื่อนใหม่ทำให้สถานที่แปลกหน้าอบอุ่นและใกล้ชิดขึ้น", en: "New friends made an unfamiliar place feel close." },
  },
];

const storyStages: StoryStage[] = [
  {
    id: "observe",
    number: "01",
    label: "Observe",
    kicker: "The close call",
    title: "Wrong lane.\nRight lesson.",
    body: "During our trip to Thailand, my group had a mild “heart attack” moment. Out of our Vietnamese habit of keeping to the right, we were happily cycling straight into oncoming traffic. Suddenly, a police officer pulled us over. He gave us a strict scolding in rapid-fire Thai, and we just froze. Because of the language barrier, all we could do was stand there with awkward, apologetic smiles. But seeing our completely clueless and guilty faces, his stern expression softened. He let out a sigh, let us off with a warning instead of a ticket, and kindly pointed us to the correct lane.",
    cue: "A familiar reflex became a foreign mistake.",
  },
  {
    id: "understand",
    number: "02",
    label: "Understand",
    kicker: "The human signal",
    title: "Empathy needs\nno translation.",
    body: "This incident helped me realize that cultural differences are often found in everyday habits, like traffic directions. More importantly, I learned that even in a stressful situation with law enforcement, when spoken language is a barrier, a sincere attitude, an apologetic smile, and a bit of human empathy become the best universal language to de-escalate the situation.",
    cue: "Sincerity crossed the language barrier.",
  },
  {
    id: "connect",
    number: "03",
    label: "Connect",
    kicker: "Beyond the road",
    title: "New places rewrite\nold reflexes.",
    body: "Looking at the bigger picture, this is a lot like stepping into a new work or study environment. If we rigidly apply our old habits, we can easily go “against traffic” with the rules of the new place. That’s why observation skills, adaptability, and a humble attitude when making mistakes are just as crucial as our professional or technical abilities.",
    cue: "Adapt before old habits steer you off course.",
  },
  {
    id: "apply",
    number: "04",
    label: "Apply",
    kicker: "The new rule",
    title: "Prepare first.\nThen move freely.",
    body: "From that nerve-wracking but hilarious experience, I set a new personal rule: always research the basic laws and culture before entering any new environment. Also, I make sure to learn a few basic local phrases like “Sorry” and “Thank you.” I believe that an open mindset and careful preparation will help us stay in the “right lane” no matter where we go.",
    cue: "Research. Listen. Adapt. Stay in the right lane.",
  },
];

const languages: { id: Language; label: string; longLabel: string }[] = [
  { id: "vi", label: "VI", longLabel: "Tiếng Việt" },
  { id: "th", label: "ไทย", longLabel: "ภาษาไทย" },
  { id: "en", label: "EN", longLabel: "English" },
];

const htmlLanguage: Record<Language, string> = { vi: "vi", th: "th", en: "en" };

export default function Home() {
  const [language, setLanguage] = useState<Language>("vi");
  const [switching, setSwitching] = useState(false);
  const [currentSlide, setCurrentSlide] = useState<1 | 2>(1);
  const [activeStage, setActiveStage] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const slideRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const text = copy[language];
  const stage = storyStages[activeStage];
  const selectedItem = selectedIndex === null ? null : galleryItems[selectedIndex];

  useEffect(() => {
    const saved = window.localStorage.getItem("thailand-slide-language") as Language | null;
    if (!saved || !(saved in copy)) return;
    const timer = window.setTimeout(() => setLanguage(saved), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = currentSlide === 2 ? "en" : htmlLanguage[language];
  }, [currentSlide, language]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = Array.from(slideRef.current?.querySelectorAll<HTMLVideoElement>(".gallery-grid video, .story-film video") ?? []);
    const syncPlayback = () => {
      videos.forEach((video) => {
        if (document.hidden || reduceMotion.matches || selectedIndex !== null) video.pause();
        else void video.play().catch(() => undefined);
      });
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    reduceMotion.addEventListener("change", syncPlayback);
    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
      reduceMotion.removeEventListener("change", syncPlayback);
    };
  }, [currentSlide, selectedIndex]);

  const changeLanguage = useCallback((nextLanguage: Language) => {
    if (nextLanguage === language || switching) return;
    setSwitching(true);
    window.setTimeout(() => {
      setLanguage(nextLanguage);
      window.localStorage.setItem("thailand-slide-language", nextLanguage);
      setSwitching(false);
    }, 180);
  }, [language, switching]);

  const goToSlide = useCallback((nextSlide: 1 | 2) => {
    if (transitioning || nextSlide === currentSlide) return;
    setTransitioning(true);
    window.setTimeout(() => {
      setCurrentSlide(nextSlide);
      if (nextSlide === 2) setActiveStage(0);
    }, 620);
    window.setTimeout(() => setTransitioning(false), 1450);
  }, [currentSlide, transitioning]);

  const selectStage = useCallback((index: number) => {
    setActiveStage((index + storyStages.length) % storyStages.length);
  }, []);

  const moveGallery = useCallback((direction: -1 | 1) => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + direction + galleryItems.length) % galleryItems.length;
    });
  }, []);

  const enterFullscreen = useCallback(async () => {
    if (!slideRef.current || document.fullscreenElement) return;
    try {
      await slideRef.current.requestFullscreen();
    } catch {
      // Embedded previews can disable fullscreen; the slide remains fully usable.
    }
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (selectedIndex !== null) {
        if (event.key === "Escape") setSelectedIndex(null);
        if (event.key === "ArrowLeft") moveGallery(-1);
        if (event.key === "ArrowRight") moveGallery(1);
        if (["Escape", "ArrowLeft", "ArrowRight"].includes(event.key)) event.preventDefault();
        return;
      }
      if (target?.matches("button, a")) return;
      if (event.key.toLowerCase() === "f") void enterFullscreen();

      if (currentSlide === 1) {
        if (event.key === "ArrowRight" || event.key === " ") {
          event.preventDefault();
          goToSlide(2);
        }
        if (event.key === "1") changeLanguage("vi");
        if (event.key === "2") changeLanguage("th");
        if (event.key === "3") changeLanguage("en");
        return;
      }

      if (event.key === "ArrowLeft" && activeStage === 0) {
        event.preventDefault();
        goToSlide(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        selectStage(activeStage - 1);
      }
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        selectStage(activeStage + 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeStage, changeLanguage, currentSlide, enterFullscreen, goToSlide, moveGallery, selectStage, selectedIndex]);

  const transitionCurtain = (
    <div className={`transition-curtain ${transitioning ? "active" : ""}`} aria-hidden="true">
      <span className="curtain-number">{currentSlide === 1 ? "02" : "01"}</span>
      <p>{currentSlide === 1 ? text.next : "Back to · Thailand field notes"}</p>
    </div>
  );

  if (currentSlide === 2) {
    return (
      <main className="presentation-shell">
        <section className="story-slide" ref={slideRef} aria-label="Thailand — slide 2 of 4">
          <div className="story-film" aria-label="Cycling through Thailand at night">
            <video autoPlay muted loop playsInline preload="metadata" poster="/images/memory-ride-poster.webp"><source src="/images/memory-ride.mp4" type="video/mp4" /></video>
            <div className="film-wash" aria-hidden="true" />
            <div className="lane-lines" aria-hidden="true"><i /><i /><i /><i /></div>

            <div className="film-meta"><span>BANGKOK · FIELD NOTE 02</span><span className="recording"><i /> REC</span></div>

            <div className="film-title">
              <p><span>!</span> A mild heart-attack moment</p>
              <h1>WRONG<br /><em>LANE.</em></h1>
              <div className="direction-note">
                <span>VIETNAM</span><b>KEEP RIGHT</b><i>→</i>
                <span>THAILAND</span><b>KEEP LEFT</b><i>←</i>
              </div>
            </div>

            <div className="warning-card" aria-hidden="true"><span className="warning-light"><i /></span><b>POLICE<br />WARNING</b><small>TICKET<br />AVOIDED</small></div>
            <p className="film-caption"><span>13.7563° N</span><span>100.5018° E</span><b>ONE WRONG TURN. ONE LASTING LESSON.</b></p>
          </div>

          <article className="story-panel">
            <header className="story-header">
              <button className="story-brand" type="button" onClick={() => goToSlide(1)} aria-label="Back to slide 1"><span className="brand-mark">TH</span><span>FIELD NOTES</span></button>
              <div className="story-tools"><span>REFLECTION CYCLE</span><button className="story-fullscreen" type="button" onClick={enterFullscreen} aria-label="Present in fullscreen" title="Present in fullscreen">⛶</button></div>
            </header>

            <div className="story-heading"><p><span>02</span> CULTURE IN MOTION</p><h2>Four turns.<br /><em>One lesson.</em></h2></div>

            <nav className="stage-tabs" aria-label="Reflection stages">
              {storyStages.map((item, index) => (
                <button key={item.id} type="button" className={index === activeStage ? "active" : ""} onClick={() => selectStage(index)} aria-current={index === activeStage ? "step" : undefined}>
                  <span>{item.number}</span><b>{item.label}</b><i />
                </button>
              ))}
            </nav>

            <section className="stage-content" key={stage.id} aria-live="polite">
              <p className="stage-kicker">{stage.kicker}</p>
              <h3>{stage.title}</h3>
              <p className="stage-body">{stage.body}</p>
            </section>

            <div className="story-takeaway">
              <span aria-hidden="true">“</span><p>{stage.cue}</p>
              <button type="button" onClick={() => selectStage(activeStage + 1)}>{activeStage === storyStages.length - 1 ? "Restart" : `Next · ${storyStages[activeStage + 1].label}`}<i aria-hidden="true">→</i></button>
            </div>

            <footer className="story-footer">
              <button type="button" onClick={() => goToSlide(1)}><span>←</span> BACK</button>
              <nav className="story-progress" aria-label="Slide progress"><b>02</b><span><i /></span><em>04</em></nav>
              <p><kbd>←</kbd><kbd>→</kbd> EXPLORE</p>
            </footer>
          </article>

          {transitionCurtain}
        </section>
      </main>
    );
  }

  return (
    <main className="presentation-shell">
      <section className="intro-slide" ref={slideRef} aria-label="Thailand — slide 1 of 4">
        <div className="paper-noise" aria-hidden="true" />

        <header className="slide-header">
          <a className="brand" href="#intro" aria-label="Thailand field notes"><span className="brand-mark">TH</span><span>FIELD NOTES</span></a>
          <div className="slide-tools">
            <div className="language-switcher" aria-label={text.language}>
              {languages.map((item) => <button className={language === item.id ? "active" : ""} key={item.id} type="button" onClick={() => changeLanguage(item.id)} aria-label={item.longLabel} aria-pressed={language === item.id}>{item.label}</button>)}
            </div>
            <button className="fullscreen-button" type="button" onClick={enterFullscreen} aria-label={text.fullscreen} title={text.fullscreen}><span aria-hidden="true">⛶</span></button>
          </div>
        </header>

        <div className={`slide-copy ${switching ? "is-switching" : ""}`} id="intro" aria-live="polite">
          <p className="eyebrow"><span>01</span>{text.eyebrow}</p><p className="country">{text.country}</p><h1>{text.title}</h1><p className="description">{text.description}</p>
          <button className="journey-button" type="button" onClick={() => setSelectedIndex(0)}><span>{text.action}</span><span aria-hidden="true">↗</span></button>
        </div>

        <div className="memory-wall" aria-label={text.galleryTitle}>
          <div className="gallery-meta"><strong>{text.galleryTitle}</strong><span>{text.galleryHint}</span></div>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <button
                className={`gallery-tile ${index === 0 ? "featured" : ""} ${index > 8 ? "extra-tile" : ""}`}
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${item.label}: ${item.caption[language]}`}
              >
                {item.kind === "video" ? (
                  <video autoPlay={index === 0} muted loop playsInline preload={index === 0 ? "metadata" : "none"} poster={item.poster} aria-hidden="true">
                    <source src={item.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image src={item.src} alt="" fill priority={index < 3} sizes="(max-width: 900px) 68vw, 24vw" />
                )}
                <span className="tile-shade" aria-hidden="true" />
                <span className="tile-label">{item.kind === "video" && <i />} {item.label}</span>
                <span className="tile-open" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>

        <div className="thai-stamp" aria-hidden="true"><span>สวัสดี</span><i /><small>SAWASDEE</small></div>
        <nav className="slide-progress" aria-label="Slide progress"><span className="current">01</span><span className="track"><i /></span><span>04</span></nav>
        <button className="navigation-hint" type="button" onClick={() => goToSlide(2)} aria-label={text.next}><kbd>→</kbd> / <kbd>SPACE</kbd></button>
        {transitionCurtain}

        {selectedItem && selectedIndex !== null && (
          <div className="gallery-viewer" role="dialog" aria-modal="true" aria-label={`${text.galleryTitle}: ${selectedItem.label}`}>
            <div className="viewer-panel">
              <header className="viewer-topbar">
                <p><span>{String(selectedIndex + 1).padStart(2, "0")}</span> / {String(galleryItems.length).padStart(2, "0")} · {selectedItem.label}</p>
                <button type="button" onClick={() => setSelectedIndex(null)} aria-label={text.close}><span aria-hidden="true">×</span></button>
              </header>

              <div
                className="viewer-stage"
                onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
                onTouchEnd={(event) => {
                  if (touchStartX.current === null) return;
                  const distance = event.changedTouches[0].clientX - touchStartX.current;
                  if (Math.abs(distance) > 42) moveGallery(distance > 0 ? -1 : 1);
                  touchStartX.current = null;
                }}
              >
                {selectedItem.kind === "video" ? (
                  <video key={selectedItem.src} autoPlay muted loop playsInline controls poster={selectedItem.poster}>
                    <source src={selectedItem.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image key={selectedItem.src} src={selectedItem.src} alt={selectedItem.caption[language]} fill sizes="(max-width: 900px) 94vw, 78vw" priority />
                )}
                <button className="viewer-arrow previous" type="button" onClick={() => moveGallery(-1)} aria-label={text.previous}>←</button>
                <button className="viewer-arrow next" type="button" onClick={() => moveGallery(1)} aria-label={text.nextMedia}>→</button>
              </div>

              <div className="viewer-caption"><span>{selectedItem.label}</span><p>{selectedItem.caption[language]}</p></div>
              <div className="viewer-thumbnails" aria-label={text.galleryTitle}>
                {galleryItems.map((item, index) => (
                  <button key={item.id} type="button" className={index === selectedIndex ? "active" : ""} onClick={() => setSelectedIndex(index)} aria-label={`${index + 1}. ${item.caption[language]}`} aria-current={index === selectedIndex ? "true" : undefined}>
                    <Image src={item.poster ?? item.src} alt="" fill sizes="72px" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
