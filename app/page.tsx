"use client";

import Image from "next/image";
import { type TouchEvent, useCallback, useEffect, useRef, useState } from "react";

type Language = "vi" | "th" | "en";
type StoryStageId = "observe" | "understand" | "connect" | "apply";
type TransitionPhase = "idle" | "enter" | "hold" | "exit";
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

type StoryCopy = {
  slideAria: string;
  filmAria: string;
  fieldNote: string;
  recording: string;
  moment: string;
  wrong: string;
  lane: string;
  vietnam: string;
  keepRight: string;
  thailand: string;
  keepLeft: string;
  policeWarning: string;
  ticketAvoided: string;
  filmCaption: string;
  backToSlide: string;
  reflectionCycle: string;
  cultureInMotion: string;
  fourTurns: string;
  oneLesson: string;
  stagesAria: string;
  next: string;
  restart: string;
  back: string;
  slideProgress: string;
  explore: string;
  transitionBack: string;
  nextSlide: string;
};

type AccentCopy = {
  slideAria: string;
  visualAria: string;
  imageAlt: string;
  insetAlt: string;
  fieldNote: string;
  signal: string;
  heroKicker: string;
  sameLanguage: string;
  differentRhythm: string;
  listenMode: string;
  focus: string;
  adapt: string;
  clarify: string;
  weeklyPlan: string;
  minutes: string;
  perWeek: string;
  accentRegions: string;
  regionIndia: string;
  regionPhilippines: string;
  regionSEA: string;
  backToSlide: string;
  reflectionCycle: string;
  globalEnglish: string;
  listenBeyond: string;
  theTextbook: string;
  stagesAria: string;
  next: string;
  restart: string;
  back: string;
  slideProgress: string;
  explore: string;
  transitionForward: string;
  transitionBack: string;
  nextSlide: string;
};

type TblCopy = {
  slideAria: string;
  visualAria: string;
  tblImageAlt: string;
  portImageAlt: string;
  fieldNote: string;
  modelLabel: string;
  zoomLabel: string;
  closeUp: string;
  bigPicture: string;
  portLabel: string;
  portCredit: string;
  backToSlide: string;
  reflectionCycle: string;
  sustainability: string;
  startWith: string;
  thePlanet: string;
  stagesAria: string;
  next: string;
  restartJourney: string;
  back: string;
  slideProgress: string;
  explore: string;
  transitionForward: string;
  transitionBack: string;
  transitionHome: string;
  nextSlide: string;
};

type EndCopy = {
  slideAria: string;
  backToSlide: string;
  fieldNote: string;
  closingChapter: string;
  thankYou: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  lessonOne: string;
  lessonTwo: string;
  lessonThree: string;
  lessonFour: string;
  fourLessons: string;
  oneDirection: string;
  replay: string;
  back: string;
  slideProgress: string;
  explore: string;
  imageAltOne: string;
  imageAltTwo: string;
  imageAltThree: string;
  imageAltFour: string;
  imageAltFive: string;
  imageAltSix: string;
  imageAltSeven: string;
  imageAltEight: string;
  transitionForward: string;
  transitionBack: string;
  transitionHome: string;
};

const copy: Record<Language, SlideCopy> = {
  vi: {
    eyebrow: "Nhật ký hành trình · Bangkok 2026",
    country: "THÁI LAN",
    title: "Một hành trình.\nNgàn nhịp sống.",
    description: "Học hỏi, khám phá và lớn lên cùng nhau — được kể lại qua những khoảnh khắc thật nhất.",
    action: "Xem đủ 24 khoảnh khắc",
    language: "Chọn ngôn ngữ",
    fullscreen: "Trình chiếu toàn màn hình",
    next: "Tiếp theo · Chuyện đi nhầm làn",
    galleryTitle: "24 KHOẢNH KHẮC",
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
    action: "ชมครบ 24 ช่วงเวลา",
    language: "เลือกภาษา",
    fullscreen: "นำเสนอแบบเต็มหน้าจอ",
    next: "ถัดไป · เรื่องราวเมื่อปั่นผิดเลน",
    galleryTitle: "24 ช่วงเวลา",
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
    action: "Explore all 24 moments",
    language: "Choose language",
    fullscreen: "Present in fullscreen",
    next: "Up next · The wrong-lane story",
    galleryTitle: "24 MOMENTS",
    galleryHint: "Tap a frame to open its story",
    close: "Close gallery",
    previous: "Previous moment",
    nextMedia: "Next moment",
  },
};

const galleryItems: GalleryItem[] = [
  {
    id: "bangkok-alley",
    kind: "video",
    src: "/images/journey-23-bangkok-alley.mp4",
    poster: "/images/journey-23-bangkok-alley-poster.webp",
    label: "BKK · 01",
    caption: { vi: "Đi sâu vào Bangkok, nơi mỗi con ngõ đều có một nhịp sống riêng.", th: "เดินลึกเข้าไปในกรุงเทพฯ ที่ทุกตรอกมีจังหวะชีวิตของตัวเอง", en: "Into Bangkok, where every alley moves to its own rhythm." },
  },
  {
    id: "crowd",
    kind: "image",
    src: "/images/journey-05-crowd.webp",
    label: "TOGETHER · 02",
    caption: { vi: "Một tập thể, nhiều câu chuyện — và một khung hình thật đông vui.", th: "ผู้คนมากมาย หลายเรื่องราว ในภาพเดียวที่เต็มไปด้วยความสุข", en: "One community, many stories, captured in one joyful frame." },
  },
  {
    id: "team-talk",
    kind: "image",
    src: "/images/journey-02-team-talk.webp",
    label: "SHARE · 03",
    caption: { vi: "Một buổi chia sẻ mở ra rất nhiều góc nhìn mới.", th: "ช่วงเวลาแบ่งปันที่เปิดมุมมองใหม่มากมาย", en: "A shared conversation opened many new points of view." },
  },
  {
    id: "meal",
    kind: "image",
    src: "/images/journey-03-meal.webp",
    label: "TASTE · 04",
    caption: { vi: "Một bữa ăn giản dị trở thành cuộc trò chuyện đáng nhớ.", th: "มื้ออาหารธรรมดา กลายเป็นบทสนทนาที่น่าจดจำ", en: "A simple meal became a conversation worth remembering." },
  },
  {
    id: "friends-mentor",
    kind: "image",
    src: "/images/journey-04-friends-mentor.webp",
    label: "CONNECT · 05",
    caption: { vi: "Những người bạn mới khiến một nơi xa lạ trở nên gần gũi.", th: "เพื่อนใหม่ทำให้สถานที่แปลกหน้ารู้สึกใกล้ชิดขึ้น", en: "New friends made an unfamiliar place feel close." },
  },
  {
    id: "ride",
    kind: "video",
    src: "/images/journey-22-night-ride.mp4",
    poster: "/images/journey-22-night-ride-poster.webp",
    label: "IN MOTION · 06",
    caption: { vi: "Bangkok về đêm — đẹp, lạ, và có một làn đường phải nhớ.", th: "กรุงเทพฯ ยามค่ำคืน — สวย แปลกใหม่ และมีเลนหนึ่งที่ต้องจดจำ", en: "Bangkok after dark — beautiful, unfamiliar, and one lane to remember." },
  },
  {
    id: "campus",
    kind: "image",
    src: "/images/journey-09-campus.webp",
    label: "CAMPUS · 07",
    caption: { vi: "Một dấu mốc nhỏ trước ngôi trường đã đón chúng tôi.", th: "หมุดหมายเล็ก ๆ หน้าโรงเรียนที่ต้อนรับพวกเรา", en: "A small landmark outside the campus that welcomed us." },
  },
  {
    id: "classroom",
    kind: "image",
    src: "/images/journey-10-classroom.webp",
    label: "LEARN · 08",
    caption: { vi: "Tập trung lắng nghe trong một lớp học hoàn toàn mới.", th: "ตั้งใจฟังในห้องเรียนที่ไม่คุ้นเคย", en: "Listening closely inside a completely new classroom." },
  },
  {
    id: "passports",
    kind: "image",
    src: "/images/journey-16-passports.webp",
    label: "ARRIVAL · 09",
    caption: { vi: "Những tấm vé và hộ chiếu mở đầu cho hành trình chung.", th: "ตั๋วและหนังสือเดินทางที่เปิดการเดินทางร่วมกัน", en: "Tickets and passports marked the start of our shared journey." },
  },
  {
    id: "river-night",
    kind: "video",
    src: "/images/journey-24-river-night.mp4",
    poster: "/images/journey-24-river-night-poster.webp",
    label: "CITY LIGHTS · 10",
    caption: { vi: "Thành phố bên sông khép lại một ngày bằng ánh sáng.", th: "เมืองริมแม่น้ำปิดท้ายวันด้วยแสงไฟ", en: "The riverside city closed the day in light." },
  },
  {
    id: "room",
    kind: "image",
    src: "/images/journey-01-room.webp",
    label: "OFF DUTY · 11",
    caption: { vi: "Một khoảnh khắc rất đời thường sau lịch trình dài.", th: "ช่วงเวลาธรรมดาหลังตารางกิจกรรมอันยาวนาน", en: "An ordinary moment after a long day on the schedule." },
  },
  {
    id: "play",
    kind: "image",
    src: "/images/journey-06-play.webp",
    label: "PLAY · 12",
    caption: { vi: "Một phút tinh nghịch giữa lịch trình nghiêm túc.", th: "ช่วงเวลาซุกซนเล็ก ๆ ระหว่างตารางที่จริงจัง", en: "A playful minute in the middle of a serious schedule." },
  },
  {
    id: "night-team",
    kind: "image",
    src: "/images/journey-07-night-team.webp",
    label: "TOGETHER · 13",
    caption: { vi: "Cả nhóm tạo dáng trong một buổi tối đầy tiếng cười.", th: "ทุกคนโพสท่าในค่ำคืนที่เต็มไปด้วยเสียงหัวเราะ", en: "The whole group posed through an evening full of laughter." },
  },
  {
    id: "stairs",
    kind: "image",
    src: "/images/journey-13-stairs.webp",
    label: "CAMPUS · 14",
    caption: { vi: "Một lời chào nhanh từ cầu thang quen thuộc của ký túc xá.", th: "คำทักทายสั้น ๆ จากบันไดหอพักที่คุ้นเคย", en: "A quick hello from the familiar dormitory stairs." },
  },
  {
    id: "music",
    kind: "video",
    src: "/images/journey-19-music.mp4",
    poster: "/images/journey-19-music-poster.webp",
    label: "NIGHT BEAT · 15",
    caption: { vi: "Âm nhạc khiến một đêm Bangkok chuyển sang nhịp hoàn toàn khác.", th: "เสียงเพลงเปลี่ยนค่ำคืนในกรุงเทพฯ ให้มีจังหวะใหม่", en: "Music moved a Bangkok night into a completely different beat." },
  },
  {
    id: "classroom-duo",
    kind: "image",
    src: "/images/journey-11-classroom-duo.webp",
    label: "FOCUS · 16",
    caption: { vi: "Cùng học, cùng trao đổi và cùng tiến bộ.", th: "เรียนรู้ แลกเปลี่ยน และก้าวไปข้างหน้าด้วยกัน", en: "Learning, exchanging ideas and moving forward together." },
  },
  {
    id: "classroom-focus",
    kind: "image",
    src: "/images/journey-12-classroom-focus.webp",
    label: "LISTEN · 17",
    caption: { vi: "Những phút lắng nghe cũng là một phần quan trọng của chuyến đi.", th: "ช่วงเวลาแห่งการรับฟังก็เป็นส่วนสำคัญของการเดินทาง", en: "Quiet listening was an important part of the journey too." },
  },
  {
    id: "van-team",
    kind: "image",
    src: "/images/journey-14-van-team.webp",
    label: "FRIENDS · 18",
    caption: { vi: "Đi đâu không quan trọng bằng việc chúng tôi đã đi cùng nhau.", th: "จุดหมายไม่สำคัญเท่ากับการที่เราได้เดินทางไปด้วยกัน", en: "The destination mattered less than travelling there together." },
  },
  {
    id: "night-walk",
    kind: "video",
    src: "/images/journey-21-night-walk.mp4",
    poster: "/images/journey-21-night-walk-poster.webp",
    label: "NIGHT WALK · 19",
    caption: { vi: "Một đoạn đường yên tĩnh để nhớ lại mọi chuyện trong ngày.", th: "เส้นทางเงียบ ๆ สำหรับทบทวนเรื่องราวตลอดวัน", en: "A quiet walk to replay everything the day had held." },
  },
  {
    id: "friends-outside",
    kind: "image",
    src: "/images/journey-15-friends-outside.webp",
    label: "HELLO · 20",
    caption: { vi: "Một cuộc gặp gỡ ngắn nhưng để lại nụ cười rất lâu.", th: "การพบกันสั้น ๆ ที่ทิ้งรอยยิ้มไว้นาน", en: "A brief meeting that left a lasting smile." },
  },
  {
    id: "mentor-selfie",
    kind: "image",
    src: "/images/journey-17-mentor-selfie.webp",
    label: "MEMORY · 21",
    caption: { vi: "Một bức ảnh tự nhiên với người bạn đã đồng hành cùng nhóm.", th: "ภาพธรรมชาติกับเพื่อนที่ร่วมเดินทางไปกับพวกเรา", en: "A spontaneous photo with a friend who shared the journey." },
  },
  {
    id: "room-story",
    kind: "video",
    src: "/images/journey-20-room-story.mp4",
    poster: "/images/journey-20-room-story-poster.webp",
    label: "STORY · 22",
    caption: { vi: "Những câu chuyện nhỏ vẫn tiếp tục khi ngày học đã kết thúc.", th: "เรื่องเล็ก ๆ ยังคงดำเนินต่อหลังวันเรียนจบลง", en: "Small stories kept unfolding after the school day ended." },
  },
  {
    id: "id-moment",
    kind: "image",
    src: "/images/journey-08-id-moment.webp",
    label: "MILESTONE · 23",
    caption: { vi: "Một cột mốc cá nhân — thông tin trên giấy tờ đã được bảo vệ.", th: "หมุดหมายส่วนตัว โดยปกป้องข้อมูลบนเอกสารไว้แล้ว", en: "A personal milestone, with document details protected." },
  },
  {
    id: "activity",
    kind: "video",
    src: "/images/journey-18-activity.mp4",
    poster: "/images/journey-18-activity-poster.webp",
    label: "BLOOPER · 24",
    caption: { vi: "Một đoạn video ngẫu hứng khiến cả nhóm nhớ mãi.", th: "วิดีโอแบบฉับพลันที่ทุกคนยังจำได้", en: "An improvised clip the whole group still remembers." },
  },
];

const storyStages: Record<Language, StoryStage[]> = {
  vi: [
    {
      id: "observe",
      number: "01",
      label: "Quan sát",
      kicker: "Khoảnh khắc thót tim",
      title: "Sai làn.\nĐúng bài học.",
      body: "Trong chuyến đi Thái Lan, cả nhóm tôi đã có một phen “đau tim” nhẹ. Theo thói quen ở Việt Nam là đi bên phải, chúng tôi vô tư đạp xe thẳng vào dòng xe ngược chiều. Bất ngờ, một cảnh sát yêu cầu cả nhóm dừng lại. Chú nghiêm khắc nhắc nhở bằng một tràng tiếng Thái rất nhanh, còn chúng tôi chỉ biết đứng sững. Vì bất đồng ngôn ngữ, cả nhóm chỉ có thể cười gượng, thành thật nhận lỗi. Nhưng khi nhìn thấy những gương mặt vừa ngơ ngác vừa áy náy, vẻ nghiêm nghị của chú dịu xuống. Chú thở dài, chỉ cảnh cáo thay vì phạt và tận tình hướng dẫn chúng tôi sang đúng làn đường.",
      cue: "Một phản xạ quen thuộc đã trở thành sai lầm ở nơi xa lạ.",
    },
    {
      id: "understand",
      number: "02",
      label: "Thấu hiểu",
      kicker: "Tín hiệu giữa con người",
      title: "Sự đồng cảm\nkhông cần phiên dịch.",
      body: "Sự việc này giúp tôi nhận ra rằng khác biệt văn hóa thường nằm trong những thói quen rất đời thường, như hướng lưu thông. Quan trọng hơn, tôi hiểu rằng ngay cả trong một tình huống căng thẳng với lực lượng chức năng, khi ngôn ngữ nói trở thành rào cản, thái độ chân thành, nụ cười nhận lỗi và một chút đồng cảm giữa người với người chính là ngôn ngữ chung hiệu quả nhất để xoa dịu tình hình.",
      cue: "Sự chân thành đã vượt qua rào cản ngôn ngữ.",
    },
    {
      id: "connect",
      number: "03",
      label: "Kết nối",
      kicker: "Vượt khỏi cung đường",
      title: "Môi trường mới\nviết lại thói quen cũ.",
      body: "Nhìn rộng hơn, câu chuyện này rất giống khi chúng ta bước vào một môi trường học tập hoặc làm việc mới. Nếu cứng nhắc áp dụng những thói quen cũ, ta rất dễ “đi ngược chiều” với quy tắc của nơi mới. Vì vậy, khả năng quan sát, thích nghi và thái độ khiêm tốn khi mắc lỗi cũng quan trọng không kém năng lực chuyên môn hay kỹ thuật.",
      cue: "Hãy thích nghi trước khi thói quen cũ đưa ta lệch hướng.",
    },
    {
      id: "apply",
      number: "04",
      label: "Vận dụng",
      kicker: "Nguyên tắc mới",
      title: "Chuẩn bị trước.\nTự tin tiến bước.",
      body: "Từ trải nghiệm vừa hồi hộp vừa buồn cười ấy, tôi đặt ra một nguyên tắc mới cho bản thân: luôn tìm hiểu những luật lệ và nét văn hóa cơ bản trước khi bước vào một môi trường mới. Tôi cũng chủ động học vài câu địa phương đơn giản như “Xin lỗi” và “Cảm ơn”. Tôi tin rằng một tư duy cởi mở cùng sự chuẩn bị cẩn thận sẽ giúp chúng ta luôn đi “đúng làn”, dù ở bất cứ đâu.",
      cue: "Tìm hiểu. Lắng nghe. Thích nghi. Luôn đi đúng làn.",
    },
  ],
  th: [
    {
      id: "observe",
      number: "01",
      label: "สังเกต",
      kicker: "ช่วงเวลาที่ใจแทบหยุดเต้น",
      title: "ผิดเลน\nแต่ได้บทเรียน",
      body: "ระหว่างทริปที่ประเทศไทย กลุ่มของเรามีช่วงเวลาที่ใจแทบหยุดเต้น ด้วยความเคยชินจากเวียดนามที่ขับชิดขวา เราจึงปั่นจักรยานเข้าไปหารถที่สวนมาอย่างสบายใจ จู่ ๆ ตำรวจก็เรียกให้หยุด เขาตักเตือนเราอย่างเคร่งขรึมด้วยภาษาไทยที่รวดเร็ว ส่วนพวกเราก็ได้แต่ยืนนิ่ง เพราะอุปสรรคทางภาษา เราทำได้เพียงยิ้มอย่างเก้อเขินและแสดงท่าทีขอโทษ เมื่อเห็นสีหน้าที่ทั้งงุนงงและรู้สึกผิดของเรา แววตาเข้มงวดของเขาก็อ่อนลง เขาถอนหายใจ ตักเตือนแทนการออกใบสั่ง และชี้ทางไปยังเลนที่ถูกต้องให้อย่างใจดี",
      cue: "ความเคยชินเดิม กลายเป็นความผิดพลาดในสถานที่ใหม่",
    },
    {
      id: "understand",
      number: "02",
      label: "เข้าใจ",
      kicker: "ภาษาสากลของมนุษย์",
      title: "ความเห็นอกเห็นใจ\nไม่ต้องมีคำแปล",
      body: "เหตุการณ์นี้ทำให้ฉันตระหนักว่า ความแตกต่างทางวัฒนธรรมมักซ่อนอยู่ในพฤติกรรมธรรมดาในชีวิตประจำวัน เช่น ทิศทางการจราจร ที่สำคัญกว่านั้น ฉันได้เรียนรู้ว่าแม้จะอยู่ในสถานการณ์ตึงเครียดกับเจ้าหน้าที่ และภาษาพูดกลายเป็นอุปสรรค ท่าทีที่จริงใจ รอยยิ้มที่แสดงความขอโทษ และความเห็นอกเห็นใจกันเล็กน้อย ก็สามารถเป็นภาษาสากลที่ดีที่สุดในการคลี่คลายสถานการณ์",
      cue: "ความจริงใจเดินทางข้ามกำแพงภาษาได้",
    },
    {
      id: "connect",
      number: "03",
      label: "เชื่อมโยง",
      kicker: "ไกลกว่าบนถนน",
      title: "สถานที่ใหม่\nเปลี่ยนความเคยชินเดิม",
      body: "เมื่อมองให้กว้างขึ้น เรื่องนี้คล้ายกับการก้าวเข้าสู่สภาพแวดล้อมการทำงานหรือการเรียนแห่งใหม่ หากเรายึดติดและนำความเคยชินเดิมมาใช้ เราอาจ “สวนทาง” กับกฎของสถานที่ใหม่ได้ง่าย ดังนั้นทักษะการสังเกต ความสามารถในการปรับตัว และความถ่อมตนเมื่อทำผิด จึงสำคัญไม่แพ้ความสามารถทางวิชาชีพหรือด้านเทคนิค",
      cue: "ปรับตัวก่อนที่ความเคยชินเดิมจะพาเราออกนอกเส้นทาง",
    },
    {
      id: "apply",
      number: "04",
      label: "นำไปใช้",
      kicker: "กฎข้อใหม่",
      title: "เตรียมตัวก่อน\nแล้วก้าวต่ออย่างมั่นใจ",
      body: "จากประสบการณ์ที่ทั้งน่าตื่นเต้นและชวนขำ ฉันตั้งกฎใหม่ให้ตัวเองว่า ต้องศึกษากฎหมายพื้นฐานและวัฒนธรรมก่อนเข้าสู่สภาพแวดล้อมใหม่เสมอ ฉันยังพยายามเรียนรู้คำท้องถิ่นง่าย ๆ เช่น “ขอโทษ” และ “ขอบคุณ” ฉันเชื่อว่าความคิดที่เปิดกว้างและการเตรียมตัวอย่างรอบคอบ จะช่วยให้เราอยู่ใน “เลนที่ถูกต้อง” ได้ไม่ว่าจะไปที่ใด",
      cue: "ศึกษา รับฟัง ปรับตัว และอยู่ในเลนที่ถูกต้อง",
    },
  ],
  en: [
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
  ],
};

const storyCopy: Record<Language, StoryCopy> = {
  vi: {
    slideAria: "Thái Lan — slide 2 trên 5",
    filmAria: "Cảnh đạp xe ban đêm tại Thái Lan",
    fieldNote: "BANGKOK · GHI CHÉP 02",
    recording: "GHI",
    moment: "Một khoảnh khắc thót tim",
    wrong: "SAI",
    lane: "LÀN.",
    vietnam: "VIỆT NAM",
    keepRight: "GIỮ PHẢI",
    thailand: "THÁI LAN",
    keepLeft: "GIỮ TRÁI",
    policeWarning: "CẢNH CÁO\nTỪ CẢNH SÁT",
    ticketAvoided: "KHÔNG BỊ\nPHẠT",
    filmCaption: "MỘT LẦN ĐI SAI. MỘT BÀI HỌC NHỚ MÃI.",
    backToSlide: "Quay lại slide 1",
    reflectionCycle: "CHU TRÌNH SUY NGẪM",
    cultureInMotion: "VĂN HÓA TRONG CHUYỂN ĐỘNG",
    fourTurns: "Bốn chặng.",
    oneLesson: "Một bài học.",
    stagesAria: "Các bước suy ngẫm",
    next: "Tiếp ·",
    restart: "Xem lại",
    back: "QUAY LẠI",
    slideProgress: "Tiến trình slide",
    explore: "KHÁM PHÁ",
    transitionBack: "Quay lại · Nhật ký Thái Lan",
    nextSlide: "Tiếp · Lắng nghe toàn cầu",
  },
  th: {
    slideAria: "ประเทศไทย — สไลด์ 2 จาก 5",
    filmAria: "ภาพปั่นจักรยานยามค่ำคืนในประเทศไทย",
    fieldNote: "กรุงเทพฯ · บันทึก 02",
    recording: "บันทึก",
    moment: "ช่วงเวลาที่ใจแทบหยุดเต้น",
    wrong: "ผิด",
    lane: "เลน",
    vietnam: "เวียดนาม",
    keepRight: "ชิดขวา",
    thailand: "ประเทศไทย",
    keepLeft: "ชิดซ้าย",
    policeWarning: "คำเตือน\nจากตำรวจ",
    ticketAvoided: "ไม่ถูก\nปรับ",
    filmCaption: "เลี้ยวผิดหนึ่งครั้ง บทเรียนที่จำไม่ลืม",
    backToSlide: "กลับไปสไลด์ 1",
    reflectionCycle: "วงจรการสะท้อนคิด",
    cultureInMotion: "วัฒนธรรมระหว่างการเดินทาง",
    fourTurns: "สี่ช่วงคิด",
    oneLesson: "หนึ่งบทเรียน",
    stagesAria: "ขั้นตอนการสะท้อนคิด",
    next: "ถัดไป ·",
    restart: "เริ่มใหม่",
    back: "ย้อนกลับ",
    slideProgress: "ความคืบหน้าของสไลด์",
    explore: "สำรวจ",
    transitionBack: "กลับสู่ · บันทึกประเทศไทย",
    nextSlide: "ถัดไป · การฟังระดับโลก",
  },
  en: {
    slideAria: "Thailand — slide 2 of 5",
    filmAria: "Cycling through Thailand at night",
    fieldNote: "BANGKOK · FIELD NOTE 02",
    recording: "REC",
    moment: "A mild heart-attack moment",
    wrong: "WRONG",
    lane: "LANE.",
    vietnam: "VIETNAM",
    keepRight: "KEEP RIGHT",
    thailand: "THAILAND",
    keepLeft: "KEEP LEFT",
    policeWarning: "POLICE\nWARNING",
    ticketAvoided: "TICKET\nAVOIDED",
    filmCaption: "ONE WRONG TURN. ONE LASTING LESSON.",
    backToSlide: "Back to slide 1",
    reflectionCycle: "REFLECTION CYCLE",
    cultureInMotion: "CULTURE IN MOTION",
    fourTurns: "Four turns.",
    oneLesson: "One lesson.",
    stagesAria: "Reflection stages",
    next: "Next ·",
    restart: "Restart",
    back: "BACK",
    slideProgress: "Slide progress",
    explore: "EXPLORE",
    transitionBack: "Back to · Thailand field notes",
    nextSlide: "Next · Listening globally",
  },
};

const accentStages: Record<Language, StoryStage[]> = {
  vi: [
    {
      id: "observe",
      number: "01",
      label: "Quan sát",
      kicker: "Tín hiệu chưa quen",
      title: "Cùng ngôn ngữ.\nKhác nhịp điệu.",
      body: "Trong thời gian học tập tại Thái Lan, chúng tôi gặp phải một rào cản giao tiếp nhỏ. Dù có nền tảng tiếng Anh khá vững, chúng tôi vẫn khó hiểu các giọng và ngữ điệu khác nhau trong bài giảng cũng như hội thoại. Ban đầu, cả nhóm phải tập trung rất nhiều mới có thể theo kịp.",
      cue: "Biết từ vựng chưa chắc đã nghe được mọi giọng nói.",
    },
    {
      id: "understand",
      number: "02",
      label: "Thấu hiểu",
      kicker: "Tiếng Anh toàn cầu",
      title: "Nghe vượt ra ngoài\ngiáo trình.",
      body: "Chúng tôi nhận ra rằng tiếng Anh trong môi trường toàn cầu không phải lúc nào cũng giống tiếng Anh trong giáo trình. Mỗi nền văn hóa tự nhiên mang theo một giọng nói và ngữ điệu khác nhau. Để giao tiếp hiệu quả, chúng ta cần sự linh hoạt, thái độ cởi mở và kỹ năng lắng nghe chủ động.",
      cue: "Khác biệt về giọng nói là dấu ấn văn hóa, không phải lỗi giao tiếp.",
    },
    {
      id: "connect",
      number: "03",
      label: "Kết nối",
      kicker: "Bối cảnh ngành IT",
      title: "Mã nguồn kết nối.\nLắng nghe phối hợp.",
      body: "Với sinh viên IT, làm việc nhóm xuyên biên giới, họp trực tuyến và hợp tác với đối tác quốc tế ngày càng phổ biến. Chỉ có kỹ năng kỹ thuật là chưa đủ. Nếu không thể hiểu các giọng tiếng Anh khác nhau, khả năng giao tiếp và phối hợp nhóm sẽ giảm đáng kể. Trải nghiệm này cho chúng tôi thấy kỹ năng ngôn ngữ gắn chặt với giao tiếp liên văn hóa.",
      cue: "Trong một đội ngũ toàn cầu, nghe đúng cũng quan trọng như viết đúng mã.",
    },
    {
      id: "apply",
      number: "04",
      label: "Vận dụng",
      kicker: "Kế hoạch 30 phút",
      title: "Luyện tai nghe.\nMở rộng thế giới.",
      body: "Từ trải nghiệm này, chúng tôi dự định dành khoảng 30 phút mỗi tuần để nghe video công nghệ và podcast của những người nói với nhiều giọng khác nhau, đặc biệt từ Ấn Độ, Philippines và Đông Nam Á. Chúng tôi cũng sẽ luyện tiếng Anh thực tế qua các hội nghị công nghệ quốc tế và livestream trên YouTube, Discord. Sau cùng, chúng tôi tin rằng khi làm việc trong các nhóm IT đa quốc gia, kỹ năng giao tiếp có thể quan trọng không kém kỹ năng kỹ thuật.",
      cue: "30 phút mỗi tuần để biến giọng lạ thành tín hiệu quen.",
    },
  ],
  th: [
    {
      id: "observe",
      number: "01",
      label: "สังเกต",
      kicker: "สัญญาณที่ยังไม่คุ้นเคย",
      title: "ภาษาเดียวกัน\nแต่จังหวะต่างกัน",
      body: "ระหว่างที่ศึกษาอยู่ในประเทศไทย เราพบอุปสรรคเล็ก ๆ ด้านการสื่อสาร แม้จะมีพื้นฐานภาษาอังกฤษที่ดี แต่เรายังเข้าใจสำเนียงและน้ำเสียงที่หลากหลายในชั้นเรียนและบทสนทนาได้ยาก ในช่วงแรก เราต้องตั้งใจฟังอย่างมากเพื่อให้ตามเนื้อหาได้ทัน",
      cue: "การรู้คำศัพท์ ไม่ได้หมายความว่าจะฟังเข้าใจทุกสำเนียง",
    },
    {
      id: "understand",
      number: "02",
      label: "เข้าใจ",
      kicker: "ภาษาอังกฤษระดับโลก",
      title: "ฟังให้ไกลกว่า\nในตำรา",
      body: "เราได้เรียนรู้ว่า ภาษาอังกฤษในสภาพแวดล้อมระดับโลกไม่ได้ฟังเหมือนภาษาอังกฤษในตำราเสมอไป แต่ละวัฒนธรรมนำสำเนียงและน้ำเสียงที่แตกต่างกันมาโดยธรรมชาติ การสื่อสารอย่างมีประสิทธิภาพจึงต้องอาศัยความยืดหยุ่น ทัศนคติที่เปิดกว้าง และทักษะการฟังอย่างตั้งใจ",
      cue: "สำเนียงที่ต่างกันคือร่องรอยของวัฒนธรรม ไม่ใช่ความผิดพลาด",
    },
    {
      id: "connect",
      number: "03",
      label: "เชื่อมโยง",
      kicker: "โลกการทำงานด้านไอที",
      title: "โค้ดสร้างระบบ\nการฟังสร้างทีม",
      body: "สำหรับนักศึกษาไอที การทำงานข้ามประเทศ การประชุมออนไลน์ และการร่วมงานกับพันธมิตรต่างชาติกลายเป็นเรื่องปกติมากขึ้น ทักษะทางเทคนิคเพียงอย่างเดียวไม่เพียงพอ หากเราไม่เข้าใจสำเนียงที่แตกต่าง การสื่อสารและการทำงานเป็นทีมจะมีประสิทธิภาพลดลงมาก ประสบการณ์นี้ทำให้เห็นว่า ทักษะภาษาสัมพันธ์โดยตรงกับการสื่อสารข้ามวัฒนธรรม",
      cue: "ในทีมระดับโลก การฟังให้เข้าใจสำคัญพอ ๆ กับการเขียนโค้ดให้ถูกต้อง",
    },
    {
      id: "apply",
      number: "04",
      label: "นำไปใช้",
      kicker: "แผนฝึก 30 นาที",
      title: "ฝึกการฟัง\nเปิดโลกการทำงาน",
      body: "จากประสบการณ์นี้ เราวางแผนใช้เวลาประมาณ 30 นาทีต่อสัปดาห์ ฟังวิดีโอเทคโนโลยีและพอดแคสต์จากผู้พูดที่มีสำเนียงหลากหลาย โดยเฉพาะจากอินเดีย ฟิลิปปินส์ และเอเชียตะวันออกเฉียงใต้ เราจะฝึกภาษาอังกฤษในสถานการณ์จริงผ่านงานประชุมเทคโนโลยีนานาชาติและไลฟ์สตรีมบน YouTube กับ Discord ท้ายที่สุด เราเชื่อว่าในทีมไอทีข้ามชาติ ทักษะการสื่อสารสำคัญได้ไม่แพ้ทักษะทางเทคนิค",
      cue: "30 นาทีต่อสัปดาห์ เพื่อเปลี่ยนสำเนียงที่ไม่คุ้นเคยให้เป็นสัญญาณที่เข้าใจได้",
    },
  ],
  en: [
    {
      id: "observe",
      number: "01",
      label: "Observe",
      kicker: "The unfamiliar signal",
      title: "Same language.\nDifferent rhythm.",
      body: "During our time studying in Thailand, we faced a small communication barrier. Even with a solid foundation in English, we found it difficult to understand different accents and intonations during lectures and conversations. At first, we had to concentrate hard just to keep up.",
      cue: "Knowing the words did not guarantee hearing every voice.",
    },
    {
      id: "understand",
      number: "02",
      label: "Understand",
      kicker: "Global English",
      title: "Listen beyond\nthe textbook.",
      body: "We learned that English in a global environment doesn’t always sound like the English in textbooks. Different cultures naturally bring different accents. To communicate effectively, we need flexibility, an open attitude, and active listening skills.",
      cue: "An accent is a mark of culture, not a communication flaw.",
    },
    {
      id: "connect",
      number: "03",
      label: "Connect",
      kicker: "The IT context",
      title: "Code connects systems.\nListening connects teams.",
      body: "For IT students, cross-border teamwork, online meetings, and working with international partners are becoming increasingly common. Technical skills alone are not enough. If we cannot understand different accents, communication and teamwork can become much less effective. This showed us that language skills are closely connected to cross-cultural communication.",
      cue: "In a global team, hearing well matters as much as coding well.",
    },
    {
      id: "apply",
      number: "04",
      label: "Apply",
      kicker: "The 30-minute plan",
      title: "Train the ear.\nExpand the world.",
      body: "From this experience, we plan to spend about 30 minutes each week listening to tech videos and podcasts from speakers with different accents, especially from India, the Philippines, and Southeast Asia. We also plan to practice real-world English by participating in international tech conferences and livestreams on platforms like YouTube and Discord. Ultimately, we believe that when working in multinational IT teams, communication skills can be just as important as technical skills.",
      cue: "Thirty minutes a week can turn unfamiliar accents into familiar signals.",
    },
  ],
};

const accentCopy: Record<Language, AccentCopy> = {
  vi: {
    slideAria: "Thái Lan — slide 3 trên 5",
    visualAria: "Sinh viên tập trung lắng nghe trong lớp học tại Thái Lan",
    imageAlt: "Sinh viên quốc tế lắng nghe bài giảng tại Thái Lan",
    insetAlt: "Nhóm sinh viên sau một hoạt động học tập công nghệ",
    fieldNote: "BANGKOK · GHI CHÉP 03",
    signal: "TÍN HIỆU TRỰC TIẾP",
    heroKicker: "Rào cản không nằm trong từ vựng",
    sameLanguage: "CÙNG NGÔN NGỮ.",
    differentRhythm: "KHÁC NHỊP ĐIỆU.",
    listenMode: "CHẾ ĐỘ LẮNG NGHE",
    focus: "TẬP TRUNG",
    adapt: "THÍCH NGHI",
    clarify: "LÀM RÕ",
    weeklyPlan: "KẾ HOẠCH LUYỆN TẬP",
    minutes: "30",
    perWeek: "PHÚT / TUẦN",
    accentRegions: "GIỌNG ƯU TIÊN",
    regionIndia: "ẤN ĐỘ",
    regionPhilippines: "PHILIPPINES",
    regionSEA: "ĐÔNG NAM Á",
    backToSlide: "Quay lại slide 2",
    reflectionCycle: "LẮNG NGHE CHỦ ĐỘNG",
    globalEnglish: "TIẾNG ANH TOÀN CẦU",
    listenBeyond: "Nghe vượt ra ngoài",
    theTextbook: "giáo trình.",
    stagesAria: "Các bước suy ngẫm về giao tiếp",
    next: "Tiếp ·",
    restart: "Xem lại",
    back: "SLIDE 02",
    slideProgress: "Tiến trình slide",
    explore: "KHÁM PHÁ",
    transitionForward: "Tiếp theo · Cùng ngôn ngữ, khác nhịp điệu",
    transitionBack: "Quay lại · Đi đúng làn",
    nextSlide: "Tiếp · Hành tinh, Con người, Lợi nhuận",
  },
  th: {
    slideAria: "ประเทศไทย — สไลด์ 3 จาก 5",
    visualAria: "นักเรียนตั้งใจฟังในชั้นเรียนที่ประเทศไทย",
    imageAlt: "นักเรียนนานาชาติกำลังฟังการบรรยายในประเทศไทย",
    insetAlt: "กลุ่มนักเรียนหลังทำกิจกรรมด้านเทคโนโลยี",
    fieldNote: "กรุงเทพฯ · บันทึก 03",
    signal: "สัญญาณสด",
    heroKicker: "อุปสรรคไม่ได้อยู่ที่คำศัพท์",
    sameLanguage: "ภาษาเดียวกัน",
    differentRhythm: "แต่จังหวะต่างกัน",
    listenMode: "โหมดการฟัง",
    focus: "ตั้งใจ",
    adapt: "ปรับตัว",
    clarify: "ถามให้ชัด",
    weeklyPlan: "แผนการฝึก",
    minutes: "30",
    perWeek: "นาที / สัปดาห์",
    accentRegions: "สำเนียงเป้าหมาย",
    regionIndia: "อินเดีย",
    regionPhilippines: "ฟิลิปปินส์",
    regionSEA: "เอเชียตะวันออกเฉียงใต้",
    backToSlide: "กลับไปสไลด์ 2",
    reflectionCycle: "การฟังอย่างตั้งใจ",
    globalEnglish: "ภาษาอังกฤษระดับโลก",
    listenBeyond: "ฟังให้ไกลกว่า",
    theTextbook: "ในตำรา",
    stagesAria: "ขั้นตอนการสะท้อนคิดด้านการสื่อสาร",
    next: "ถัดไป ·",
    restart: "เริ่มใหม่",
    back: "สไลด์ 02",
    slideProgress: "ความคืบหน้าของสไลด์",
    explore: "สำรวจ",
    transitionForward: "ถัดไป · ภาษาเดียวกัน แต่จังหวะต่างกัน",
    transitionBack: "ย้อนกลับ · อยู่ในเลนที่ถูกต้อง",
    nextSlide: "ถัดไป · โลก ผู้คน ผลกำไร",
  },
  en: {
    slideAria: "Thailand — slide 3 of 5",
    visualAria: "Students listening closely during a lecture in Thailand",
    imageAlt: "International students listening during a lecture in Thailand",
    insetAlt: "A student team after a technology learning activity",
    fieldNote: "BANGKOK · FIELD NOTE 03",
    signal: "LIVE SIGNAL",
    heroKicker: "The barrier was not vocabulary",
    sameLanguage: "SAME LANGUAGE.",
    differentRhythm: "DIFFERENT RHYTHM.",
    listenMode: "LISTENING MODE",
    focus: "FOCUS",
    adapt: "ADAPT",
    clarify: "CLARIFY",
    weeklyPlan: "PRACTICE PLAN",
    minutes: "30",
    perWeek: "MIN / WEEK",
    accentRegions: "ACCENTS TO TRAIN",
    regionIndia: "INDIA",
    regionPhilippines: "PHILIPPINES",
    regionSEA: "SOUTHEAST ASIA",
    backToSlide: "Back to slide 2",
    reflectionCycle: "ACTIVE LISTENING",
    globalEnglish: "GLOBAL ENGLISH",
    listenBeyond: "Listen beyond",
    theTextbook: "the textbook.",
    stagesAria: "Communication reflection stages",
    next: "Next ·",
    restart: "Restart",
    back: "SLIDE 02",
    slideProgress: "Slide progress",
    explore: "EXPLORE",
    transitionForward: "Up next · Same language, different rhythm",
    transitionBack: "Back to · The right lane",
    nextSlide: "Next · Planet, People, Profit",
  },
};

const tblStages: Record<Language, StoryStage[]> = {
  vi: [
    {
      id: "observe",
      number: "01",
      label: "Quan sát",
      kicker: "Từ chi tiết đến toàn cảnh",
      title: "Zoom out.\nNhìn thấy hệ thống.",
      body: "Xin chào mọi người. Trong chuyến đi Thái Lan vừa qua, có thể chúng tôi đã bị cuốn vào niềm vui và những trải nghiệm mới, nhưng không nên quên những bài học vô cùng ý nghĩa và hữu ích đã thu nhận được. Trong những tuần ở Thái Lan, điều khiến tôi hứng thú nhất là mô hình TBL. Tuy nhiên, nó sẽ không có nhiều ý nghĩa đến vậy nếu tôi chưa từng chơi trò ‘Zoom’ — sắp xếp các bức ảnh từ chi tiết cận cảnh đến bức tranh toàn cảnh, cho thấy một hành động nhỏ có thể tạo nên tác động rất lớn.\n\nNhờ đó, tôi nhận ra một mối liên hệ thú vị giữa ba bài giảng và hai khái niệm ấn tượng: ‘Marketing cho một tập đoàn khổng lồ khác gì Marketing cho một người vô gia cư?’ và ‘Hệ sinh thái sáng tạo’.",
      cue: "Một hành động nhỏ có thể tạo ra một làn sóng lớn.",
    },
    {
      id: "understand",
      number: "02",
      label: "Thấu hiểu",
      kicker: "Điểm bắt đầu của giá trị",
      title: "Con người kết nối.\nGiá trị xuất hiện.",
      body: "Trò chơi Zoom và những khái niệm này đã cho tôi một bài học lớn. Dù là một tập đoàn hay một người vô gia cư, cốt lõi của marketing hiện đại — hay bất kỳ dự án nào — đều bắt đầu từ việc thấu hiểu và giải quyết vấn đề của Con người. Khi nhiều cá nhân kết nối với nhau bằng sự sáng tạo, họ hình thành một hệ sinh thái sáng tạo tạo ra Giá trị và Lợi nhuận.\n\nTuy nhiên, tất cả sẽ sụp đổ nếu thiếu một yếu tố cốt lõi: Môi trường (Hành tinh). Con người sống trên một hành tinh, đúng không?",
      cue: "Con người tạo nên giá trị — nhưng chỉ trên một Hành tinh còn sống.",
    },
    {
      id: "connect",
      number: "03",
      label: "Kết nối",
      kicker: "Trật tự của sự bền vững",
      title: "Hành tinh trước.\nLợi nhuận sau.",
      body: "Điều này kết nối hoàn hảo với mô hình Triple Bottom Line (TBL) mà chúng tôi đã học, cụ thể theo trình tự: Hành tinh → Con người → Lợi nhuận. Hành tinh là nền tảng. Chúng ta không thể giải quyết xung đột xã hội, thực sự thấu hiểu Con người hoặc xây dựng một hệ sinh thái sáng tạo có lợi nhuận trên một hành tinh đang chết dần.\n\nThực tế, cả 17 Mục tiêu Phát triển Bền vững (SDGs) đều xoay quanh việc duy trì sự cân bằng này. Đó mới là phát triển bền vững thực sự.",
      cue: "Planet → People → Profit là quan hệ phụ thuộc, không chỉ là khẩu hiệu.",
    },
    {
      id: "apply",
      number: "04",
      label: "Vận dụng",
      kicker: "Mô hình cho UMT",
      title: "Bắt đầu từ cảng.\nLan tỏa tới cộng đồng.",
      body: "Vậy chúng ta có thể áp dụng điều này tại UMT như thế nào? Trường chúng ta có một lợi thế địa lý đặc biệt: nằm gần cảng biển. Cảng biển là trung tâm của logistics và dòng chảy kinh tế, nhưng cũng đối mặt với nhiều rủi ro về chất thải công nghiệp và ô nhiễm nguồn nước.\n\nTôi đề xuất thành lập một Câu lạc bộ Sinh viên UMT bắt đầu từ Hành tinh: thực hiện các dự án tái chế rác thải từ cảng hoặc những chiến dịch bảo vệ nguồn nước quanh trường và khu vực cảng.\n\nThông qua các hoạt động vì môi trường (Hành tinh), sinh viên UMT sẽ nâng cao nhận thức, rèn luyện kỹ năng thực tế và tạo tác động tích cực đến cộng đồng địa phương sống gần cảng (Con người). Việc này không chỉ làm sạch môi trường mà còn trực tiếp thay đổi tư duy và đạo đức của cộng đồng.\n\nTốt hơn nữa, câu lạc bộ sẽ hoạt động như một ‘Hệ sinh thái sáng tạo’ thu nhỏ ngay trong trường. Không ai làm việc một mình. Sinh viên IT có thể lập trình ứng dụng quản lý rác thải, sinh viên Thiết kế xây dựng chiến dịch hình ảnh, còn sinh viên Kinh doanh kêu gọi nguồn tài trợ.\n\nKhi sinh viên nhiều ngành cộng tác như vậy, Lợi nhuận sẽ được tạo ra! Không chỉ cho UMT mà cho cả cộng đồng. Hiệu ứng lan tỏa này sẽ xây dựng hình ảnh sinh viên UMT năng động, có tư duy bền vững, thu hút các doanh nghiệp cảng biển và logistics lớn tài trợ, hợp tác và cuối cùng tuyển dụng chúng ta.",
      cue: "Một câu lạc bộ. Nhiều chuyên ngành. Một hệ sinh thái sáng tạo.",
    },
  ],
  th: [
    {
      id: "observe",
      number: "01",
      label: "สังเกต",
      kicker: "จากรายละเอียดสู่ภาพรวม",
      title: "ซูมออก\nมองเห็นทั้งระบบ",
      body: "สวัสดีทุกคน ระหว่างการเดินทางไปประเทศไทยครั้งล่าสุด เราอาจเพลิดเพลินกับความสนุกและประสบการณ์ใหม่ ๆ จนเกือบลืมบทเรียนที่ทั้งมีความหมายและนำไปใช้ได้จริง ตลอดหลายสัปดาห์ในประเทศไทย สิ่งที่ฉันสนใจมากที่สุดคือโมเดล TBL แต่โมเดลนี้คงไม่มีความหมายเท่าเดิม หากฉันไม่ได้เล่นเกม ‘Zoom’ ซึ่งให้เรียงภาพจากรายละเอียดระยะใกล้ไปสู่ภาพรวม เพื่อแสดงให้เห็นว่าการกระทำเล็ก ๆ สามารถสร้างผลกระทบมหาศาลได้\n\nจากกิจกรรมนี้ ฉันมองเห็นความเชื่อมโยงที่น่าสนใจระหว่างบทเรียนสามหัวข้อกับแนวคิดที่น่าประทับใจสองเรื่อง ได้แก่ ‘การตลาดสำหรับบริษัทขนาดใหญ่แตกต่างจากการตลาดสำหรับคนไร้บ้านอย่างไร?’ และ ‘ระบบนิเวศสร้างสรรค์’",
      cue: "การกระทำเล็ก ๆ หนึ่งครั้ง สามารถสร้างผลกระทบเป็นวงกว้างได้",
    },
    {
      id: "understand",
      number: "02",
      label: "เข้าใจ",
      kicker: "จุดเริ่มต้นของคุณค่า",
      title: "ผู้คนเชื่อมโยง\nคุณค่าจึงเกิดขึ้น",
      body: "เกม Zoom และแนวคิดเหล่านี้ให้บทเรียนสำคัญแก่ฉัน ไม่ว่าจะเป็นบริษัทหรือคนไร้บ้าน หัวใจของการตลาดสมัยใหม่ — หรือโครงการใด ๆ — เริ่มจากการเข้าใจและแก้ปัญหาของผู้คน เมื่อผู้คนหลากหลายเชื่อมโยงกันผ่านความคิดสร้างสรรค์ พวกเขาจะก่อให้เกิดระบบนิเวศสร้างสรรค์ที่สร้างคุณค่าและผลกำไร\n\nอย่างไรก็ตาม ทุกอย่างจะพังทลายหากขาดองค์ประกอบหลักเพียงหนึ่งเดียว นั่นคือสิ่งแวดล้อมหรือโลก เพราะผู้คนอาศัยอยู่บนโลก ใช่ไหม?",
      cue: "ผู้คนสร้างคุณค่าได้ — แต่ต้องอยู่บนโลกที่ยังมีชีวิต",
    },
    {
      id: "connect",
      number: "03",
      label: "เชื่อมโยง",
      kicker: "ลำดับของความยั่งยืน",
      title: "โลกมาก่อน\nผลกำไรมาทีหลัง",
      body: "เรื่องนี้เชื่อมโยงอย่างลงตัวกับโมเดล Triple Bottom Line (TBL) ที่เราเรียน โดยมีลำดับคือ โลก → ผู้คน → ผลกำไร โลกคือรากฐาน เราไม่สามารถแก้ความขัดแย้งทางสังคม เข้าใจผู้คนอย่างแท้จริง หรือสร้างระบบนิเวศสร้างสรรค์ที่ทำกำไรได้ บนโลกที่กำลังเสื่อมสลาย\n\nในความเป็นจริง เป้าหมายการพัฒนาที่ยั่งยืนทั้ง 17 ข้อ (SDGs) ล้วนมุ่งรักษาสมดุลนี้ นั่นคือความยั่งยืนอย่างแท้จริง",
      cue: "โลก → ผู้คน → ผลกำไร คือความสัมพันธ์ที่พึ่งพากัน ไม่ใช่แค่คำขวัญ",
    },
    {
      id: "apply",
      number: "04",
      label: "นำไปใช้",
      kicker: "โมเดลสำหรับ UMT",
      title: "เริ่มจากท่าเรือ\nส่งต่อสู่ชุมชน",
      body: "แล้วเราจะนำแนวคิดนี้มาใช้ที่ UMT ได้อย่างไร? มหาวิทยาลัยของเรามีข้อได้เปรียบทางภูมิศาสตร์ที่โดดเด่น เพราะตั้งอยู่ใกล้ท่าเรือ ท่าเรือเป็นศูนย์กลางของโลจิสติกส์และการไหลเวียนทางเศรษฐกิจ แต่ก็เผชิญความเสี่ยงจากของเสียอุตสาหกรรมและมลพิษทางน้ำอย่างมาก\n\nฉันเสนอให้จัดตั้งชมรมนักศึกษา UMT ที่เริ่มต้นจากโลก โดยทำโครงการรีไซเคิลของเสียจากท่าเรือ หรือรณรงค์ปกป้องแหล่งน้ำรอบมหาวิทยาลัยและบริเวณท่าเรือ\n\nผ่านกิจกรรมด้านสิ่งแวดล้อมเหล่านี้ นักศึกษา UMT จะสร้างความตระหนัก พัฒนาทักษะจากการลงมือจริง และสร้างผลกระทบเชิงบวกต่อชุมชนท้องถิ่นใกล้ท่าเรือ การทำเช่นนี้ไม่เพียงช่วยทำความสะอาดสิ่งแวดล้อม แต่ยังส่งผลโดยตรงต่อวิธีคิดและจริยธรรมของชุมชน\n\nยิ่งไปกว่านั้น ชมรมจะเป็น ‘ระบบนิเวศสร้างสรรค์’ ขนาดย่อมในมหาวิทยาลัย ไม่มีใครทำงานเพียงลำพัง นักศึกษาไอทีสามารถพัฒนาแอปจัดการขยะ นักศึกษาออกแบบสามารถสร้างแคมเปญภาพ และนักศึกษาธุรกิจสามารถนำเสนอแผนเพื่อขอเงินทุน\n\nเมื่อผู้เรียนต่างสาขาร่วมมือกันเช่นนี้ ผลกำไรก็เกิดขึ้น ไม่ใช่เพียงสำหรับ UMT แต่สำหรับทั้งชุมชน ผลกระทบที่แผ่ขยายนี้จะสร้างภาพลักษณ์ของนักศึกษา UMT ที่กระตือรือร้นและใส่ใจความยั่งยืน ดึงดูดบริษัทท่าเรือและโลจิสติกส์รายใหญ่ให้เข้ามาสนับสนุน ร่วมมือ และท้ายที่สุดรับเราเข้าทำงาน",
      cue: "หนึ่งชมรม หลายสาขา หนึ่งระบบนิเวศสร้างสรรค์",
    },
  ],
  en: [
    {
      id: "observe",
      number: "01",
      label: "Observe",
      kicker: "From detail to big picture",
      title: "Zoom out.\nSee the system.",
      body: "Hello everyone. During our recent trip to Thailand, we might have been caught up in all the fun and new experiences, but let’s not forget the incredibly meaningful and useful lessons we gathered. Over the past few weeks in Thailand, what interested me the most was the TBL model. But it wouldn’t have meant as much if I hadn’t played a game called ‘Zoom’—arranging photos from close-up details to the big picture, showing how a small action can create a massive impact.\n\nThanks to this, I realized a fascinating connection between three of our lectures and two impressive concepts: ‘What is the difference between Marketing for a giant corporation and Marketing for a homeless person?’ and the ‘Creative Ecosystem’.",
      cue: "One small action can create a massive ripple.",
    },
    {
      id: "understand",
      number: "02",
      label: "Understand",
      kicker: "Where value begins",
      title: "People connect.\nValue emerges.",
      body: "The Zoom game and these concepts taught me a great lesson. Whether it’s a corporation or a homeless person, the core of modern marketing—or any project—starts with understanding and solving the problems of People. When different individuals connect through creativity, they form a creative ecosystem that generates Value and Profit.\n\nHowever, all of this would collapse without one core element: the Environment (Planet). People live on a planet, right?",
      cue: "People create value—but only on a living Planet.",
    },
    {
      id: "connect",
      number: "03",
      label: "Connect",
      kicker: "The order of sustainability",
      title: "Planet first.\nProfit follows.",
      body: "This connects perfectly with the Triple Bottom Line (TBL) model we learned, specifically the progression: Planet → People → Profit. The Planet is the foundation. You cannot resolve social conflicts, truly understand People, or build a profitable creative ecosystem on a dying planet.\n\nIn fact, all 17 Sustainable Development Goals (SDGs) revolve around maintaining this balance. That’s true sustainability.",
      cue: "Planet → People → Profit is a dependency, not a slogan.",
    },
    {
      id: "apply",
      number: "04",
      label: "Apply",
      kicker: "A model for UMT",
      title: "Start at the port.\nRipple through community.",
      body: "So, how can we apply this at UMT? Our university has a unique geographical advantage: we are located near a seaport. A seaport is a hub for logistics and economic flow, but it also faces significant risks regarding industrial waste and water pollution.\n\nI propose starting a UMT Student Club that begins with the Planet: running projects to recycle waste from the port, or campaigns to protect the water sources around our campus and the harbor.\n\nThrough these environmental actions (Planet), UMT students will raise awareness, gain practical skills, and create a positive impact on the local community living near the port (People). Doing this doesn’t just clean up the environment; it directly influences the mindset and ethics of the community.\n\nEven better, this club will act as a mini ‘Creative Ecosystem’ right here on campus. No one will work alone. IT students can code a waste management app, Design students can create visual campaigns, and Business students can pitch for funding.\n\nWhen cross-major students collaborate like this, that’s when Profit is generated! Not just for UMT, but for the whole community. This ripple effect will build a brand of dynamic, sustainability-minded UMT students, attracting major seaport and logistics companies to sponsor, partner with, and eventually hire us.",
      cue: "One club. Many majors. One creative ecosystem.",
    },
  ],
};

const tblCopy: Record<Language, TblCopy> = {
  vi: {
    slideAria: "Thái Lan — slide 4 trên 5",
    visualAria: "Mô hình Hành tinh, Con người, Lợi nhuận và cảng UMT",
    tblImageAlt: "Minh họa mô hình Hành tinh dẫn đến Con người và Lợi nhuận bền vững",
    portImageAlt: "Toàn cảnh cảng container và dòng chảy logistics gần UMT",
    fieldNote: "BANGKOK · GHI CHÉP 04",
    modelLabel: "TRIPLE BOTTOM LINE",
    zoomLabel: "TRÒ CHƠI ZOOM",
    closeUp: "CHI TIẾT",
    bigPicture: "TOÀN CẢNH",
    portLabel: "UMT × CẢNG BIỂN",
    portCredit: "ẢNH TƯ LIỆU",
    backToSlide: "Quay lại slide 3",
    reflectionCycle: "TƯ DUY HỆ THỐNG",
    sustainability: "PHÁT TRIỂN BỀN VỮNG",
    startWith: "Bắt đầu từ",
    thePlanet: "Hành tinh.",
    stagesAria: "Các bước suy ngẫm về Triple Bottom Line",
    next: "Tiếp ·",
    restartJourney: "Về đầu hành trình",
    back: "SLIDE 03",
    slideProgress: "Tiến trình slide",
    explore: "KHÁM PHÁ",
    transitionForward: "Tiếp theo · Hành tinh, Con người, Lợi nhuận",
    transitionBack: "Quay lại · Lắng nghe toàn cầu",
    transitionHome: "Trở về · Nhật ký Thái Lan",
    nextSlide: "Kết thúc · Điều còn ở lại",
  },
  th: {
    slideAria: "ประเทศไทย — สไลด์ 4 จาก 5",
    visualAria: "โมเดลโลก ผู้คน ผลกำไร และท่าเรือของ UMT",
    tblImageAlt: "ภาพแสดงโลกที่นำไปสู่ผู้คนและผลกำไรอย่างยั่งยืน",
    portImageAlt: "ภาพมุมกว้างของท่าเรือตู้คอนเทนเนอร์และการไหลเวียนโลจิสติกส์ใกล้ UMT",
    fieldNote: "กรุงเทพฯ · บันทึก 04",
    modelLabel: "TRIPLE BOTTOM LINE",
    zoomLabel: "เกม ZOOM",
    closeUp: "รายละเอียด",
    bigPicture: "ภาพรวม",
    portLabel: "UMT × ท่าเรือ",
    portCredit: "ภาพอ้างอิง",
    backToSlide: "กลับไปสไลด์ 3",
    reflectionCycle: "การคิดเชิงระบบ",
    sustainability: "ความยั่งยืน",
    startWith: "เริ่มต้นจาก",
    thePlanet: "โลก",
    stagesAria: "ขั้นตอนการสะท้อนคิดเรื่อง Triple Bottom Line",
    next: "ถัดไป ·",
    restartJourney: "กลับสู่จุดเริ่มต้น",
    back: "สไลด์ 03",
    slideProgress: "ความคืบหน้าของสไลด์",
    explore: "สำรวจ",
    transitionForward: "ถัดไป · โลก ผู้คน ผลกำไร",
    transitionBack: "ย้อนกลับ · การฟังระดับโลก",
    transitionHome: "กลับสู่ · บันทึกประเทศไทย",
    nextSlide: "บทส่งท้าย · สิ่งที่ยังคงอยู่",
  },
  en: {
    slideAria: "Thailand — slide 4 of 5",
    visualAria: "The Planet, People, Profit model and UMT port opportunity",
    tblImageAlt: "An illustration of Planet leading to People and sustainable Profit",
    portImageAlt: "An aerial view of the container port and logistics flow near UMT",
    fieldNote: "BANGKOK · FIELD NOTE 04",
    modelLabel: "TRIPLE BOTTOM LINE",
    zoomLabel: "THE ZOOM GAME",
    closeUp: "CLOSE-UP",
    bigPicture: "BIG PICTURE",
    portLabel: "UMT × SEAPORT",
    portCredit: "REFERENCE IMAGE",
    backToSlide: "Back to slide 3",
    reflectionCycle: "SYSTEMS THINKING",
    sustainability: "TRUE SUSTAINABILITY",
    startWith: "Start with",
    thePlanet: "the Planet.",
    stagesAria: "Triple Bottom Line reflection stages",
    next: "Next ·",
    restartJourney: "Back to the beginning",
    back: "SLIDE 03",
    slideProgress: "Slide progress",
    explore: "EXPLORE",
    transitionForward: "Up next · Planet, People, Profit",
    transitionBack: "Back to · Global listening",
    transitionHome: "Return to · Thailand field notes",
    nextSlide: "Finale · What stays with us",
  },
};

const endCopy: Record<Language, EndCopy> = {
  vi: {
    slideAria: "Thái Lan — slide kết thúc 5 trên 5",
    backToSlide: "Quay lại slide 4",
    fieldNote: "THAILAND · GHI CHÉP CUỐI",
    closingChapter: "CHƯƠNG KẾT · KHỞI ĐẦU MỚI",
    thankYou: "CẢM ƠN",
    titleLead: "Hành trình khép lại.",
    titleAccent: "Bài học còn vang.",
    subtitle: "Chúng tôi rời Thái Lan với nhiều hơn những bức ảnh — đó là khả năng thích nghi, lắng nghe, kết nối và hành động có trách nhiệm.",
    lessonOne: "THÍCH NGHI",
    lessonTwo: "LẮNG NGHE",
    lessonThree: "KẾT NỐI",
    lessonFour: "BỀN VỮNG",
    fourLessons: "BỐN BÀI HỌC",
    oneDirection: "MỘT HƯỚNG ĐI",
    replay: "XEM LẠI HÀNH TRÌNH",
    back: "SLIDE 04",
    slideProgress: "Tiến trình slide",
    explore: "KẾT THÚC",
    imageAltOne: "Nhóm sinh viên cùng nhau trong chuyến đi Thái Lan",
    imageAltTwo: "Khoảnh khắc học tập và kết nối tại Thái Lan",
    imageAltThree: "Thành phố Bangkok bên sông về đêm",
    imageAltFour: "Sinh viên UMT trong hoạt động học tập tại cảng",
    imageAltFive: "Khoảnh khắc vui chơi của nhóm trong chuyến đi",
    imageAltSix: "Nhóm bạn đồng hành trên xe trong hành trình",
    imageAltSeven: "Một hoạt động tương tác đầy năng lượng của sinh viên",
    imageAltEight: "Hai sinh viên cùng tập trung trong lớp học",
    transitionForward: "Kết thúc · Điều còn ở lại",
    transitionBack: "Quay lại · Hành tinh, Con người, Lợi nhuận",
    transitionHome: "Bắt đầu lại · Một hành trình, ngàn nhịp sống",
  },
  th: {
    slideAria: "ประเทศไทย — สไลด์ปิดท้าย 5 จาก 5",
    backToSlide: "กลับไปสไลด์ 4",
    fieldNote: "ประเทศไทย · บันทึกสุดท้าย",
    closingChapter: "บทส่งท้าย · จุดเริ่มต้นใหม่",
    thankYou: "ขอบคุณ",
    titleLead: "การเดินทางจบลง",
    titleAccent: "แต่บทเรียนยังคงอยู่",
    subtitle: "เราเดินทางออกจากประเทศไทยพร้อมสิ่งที่มากกว่าภาพถ่าย — ความสามารถในการปรับตัว รับฟัง เชื่อมโยง และลงมือทำอย่างรับผิดชอบ",
    lessonOne: "ปรับตัว",
    lessonTwo: "รับฟัง",
    lessonThree: "เชื่อมโยง",
    lessonFour: "ยั่งยืน",
    fourLessons: "สี่บทเรียน",
    oneDirection: "หนึ่งทิศทาง",
    replay: "ชมการเดินทางอีกครั้ง",
    back: "สไลด์ 04",
    slideProgress: "ความคืบหน้าของสไลด์",
    explore: "จบบริบูรณ์",
    imageAltOne: "กลุ่มนักเรียนร่วมกันระหว่างการเดินทางในประเทศไทย",
    imageAltTwo: "ช่วงเวลาแห่งการเรียนรู้และการเชื่อมโยงในประเทศไทย",
    imageAltThree: "กรุงเทพฯ ริมแม่น้ำในยามค่ำคืน",
    imageAltFour: "นักศึกษา UMT ระหว่างกิจกรรมการเรียนรู้ที่ท่าเรือ",
    imageAltFive: "ช่วงเวลาแห่งความสนุกของกลุ่มระหว่างการเดินทาง",
    imageAltSix: "กลุ่มเพื่อนร่วมเดินทางด้วยกันบนรถ",
    imageAltSeven: "กิจกรรมแบบมีส่วนร่วมที่เต็มไปด้วยพลังของนักเรียน",
    imageAltEight: "นักเรียนสองคนตั้งใจเรียนร่วมกันในชั้นเรียน",
    transitionForward: "บทส่งท้าย · สิ่งที่ยังคงอยู่",
    transitionBack: "ย้อนกลับ · โลก ผู้คน ผลกำไร",
    transitionHome: "เริ่มใหม่ · หนึ่งการเดินทาง พันจังหวะชีวิต",
  },
  en: {
    slideAria: "Thailand — closing slide 5 of 5",
    backToSlide: "Back to slide 4",
    fieldNote: "THAILAND · FINAL FIELD NOTE",
    closingChapter: "CLOSING CHAPTER · NEW BEGINNING",
    thankYou: "THANK YOU",
    titleLead: "The trip ends.",
    titleAccent: "The lessons travel on.",
    subtitle: "We leave Thailand with more than photographs — we carry the ability to adapt, listen, connect, and act with responsibility.",
    lessonOne: "ADAPT",
    lessonTwo: "LISTEN",
    lessonThree: "CONNECT",
    lessonFour: "SUSTAIN",
    fourLessons: "FOUR LESSONS",
    oneDirection: "ONE DIRECTION",
    replay: "REPLAY THE JOURNEY",
    back: "SLIDE 04",
    slideProgress: "Slide progress",
    explore: "THE END",
    imageAltOne: "The student group together during the Thailand journey",
    imageAltTwo: "A moment of learning and connection in Thailand",
    imageAltThree: "Bangkok by the river at night",
    imageAltFour: "UMT students during a learning activity at the port",
    imageAltFive: "A playful group moment during the journey",
    imageAltSix: "Friends travelling together in the van",
    imageAltSeven: "An energetic interactive student activity",
    imageAltEight: "Two students focusing together in class",
    transitionForward: "Finale · What stays with us",
    transitionBack: "Back to · Planet, People, Profit",
    transitionHome: "Begin again · One journey, a thousand rhythms",
  },
};

const languages: { id: Language; label: string; longLabel: string }[] = [
  { id: "vi", label: "VI", longLabel: "Tiếng Việt" },
  { id: "th", label: "ไทย", longLabel: "ภาษาไทย" },
  { id: "en", label: "EN", longLabel: "English" },
];

const mobileNavigationCopy: Record<Language, { previous: string; next: string; hint: string }> = {
  vi: { previous: "Slide trước", next: "Slide tiếp theo", hint: "Vuốt ngang để chuyển slide" },
  th: { previous: "สไลด์ก่อนหน้า", next: "สไลด์ถัดไป", hint: "ปัดซ้ายหรือขวาเพื่อเปลี่ยนสไลด์" },
  en: { previous: "Previous slide", next: "Next slide", hint: "Swipe sideways to change slides" },
};

const htmlLanguage: Record<Language, string> = { vi: "vi", th: "th", en: "en" };

export default function Home() {
  const [language, setLanguage] = useState<Language>("vi");
  const [switching, setSwitching] = useState(false);
  const [currentSlide, setCurrentSlide] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [activeStage, setActiveStage] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");
  const [transitionTarget, setTransitionTarget] = useState<1 | 2 | 3 | 4 | 5 | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [galleryPage, setGalleryPage] = useState(0);
  const slideRef = useRef<HTMLElement>(null);
  const transitionTimers = useRef<number[]>([]);
  const touchStartX = useRef<number | null>(null);
  const deckTouchStart = useRef<{ x: number; y: number } | null>(null);
  const text = copy[language];
  const storyText = storyCopy[language];
  const stages = storyStages[language];
  const stage = stages[activeStage];
  const accentText = accentCopy[language];
  const listeningStages = accentStages[language];
  const listeningStage = listeningStages[activeStage];
  const tblText = tblCopy[language];
  const sustainabilityStages = tblStages[language];
  const sustainabilityStage = sustainabilityStages[activeStage];
  const endingText = endCopy[language];
  const selectedItem = selectedIndex === null ? null : galleryItems[selectedIndex];
  const transitioning = transitionPhase !== "idle";
  const galleryPageCount = Math.ceil(galleryItems.length / 9);

  useEffect(() => {
    const saved = window.localStorage.getItem("thailand-slide-language") as Language | null;
    if (!saved || !(saved in copy)) return;
    const timer = window.setTimeout(() => setLanguage(saved), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLanguage[language];
  }, [language]);

  useEffect(() => () => {
    transitionTimers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = Array.from(slideRef.current?.querySelectorAll<HTMLVideoElement>(".gallery-grid video, .story-film video") ?? []);
    const syncPlayback = () => {
      videos.forEach((video) => {
        const tile = video.closest(".gallery-tile");
        const hiddenGalleryPage = tile !== null && !tile.classList.contains("page-active");
        if (document.hidden || reduceMotion.matches || selectedIndex !== null || hiddenGalleryPage) video.pause();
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
  }, [currentSlide, galleryPage, selectedIndex]);

  const changeLanguage = useCallback((nextLanguage: Language) => {
    if (nextLanguage === language || switching) return;
    setSwitching(true);
    window.setTimeout(() => {
      setLanguage(nextLanguage);
      window.localStorage.setItem("thailand-slide-language", nextLanguage);
      setSwitching(false);
    }, 180);
  }, [language, switching]);

  const goToSlide = useCallback((nextSlide: 1 | 2 | 3 | 4 | 5) => {
    if (transitioning || nextSlide === currentSlide) return;
    setTransitionTarget(nextSlide);
    setTransitionPhase("enter");
    transitionTimers.current = [
      window.setTimeout(() => {
        setTransitionPhase("hold");
        setCurrentSlide(nextSlide);
        if (nextSlide !== 1) setActiveStage(0);
      }, 680),
      window.setTimeout(() => setTransitionPhase("exit"), 780),
      window.setTimeout(() => {
        setTransitionPhase("idle");
        setTransitionTarget(null);
      }, 1500),
    ];
  }, [currentSlide, transitioning]);

  const moveDeck = useCallback((direction: -1 | 1) => {
    if (direction === -1 && currentSlide === 1) return;
    const nextSlide = currentSlide === 5 && direction === 1 ? 1 : currentSlide + direction;
    goToSlide(nextSlide as 1 | 2 | 3 | 4 | 5);
  }, [currentSlide, goToSlide]);

  const handleDeckTouchStart = useCallback((event: TouchEvent<HTMLElement>) => {
    const target = event.target as Element | null;
    if (selectedIndex !== null || transitioning || target?.closest("button, a, .gallery-grid, .gallery-viewer, .stage-tabs, .accent-stage-tabs, .tbl-stage-tabs")) {
      deckTouchStart.current = null;
      return;
    }
    const touch = event.touches[0];
    deckTouchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  }, [selectedIndex, transitioning]);

  const handleDeckTouchEnd = useCallback((event: TouchEvent<HTMLElement>) => {
    const start = deckTouchStart.current;
    deckTouchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    if (Math.abs(distanceX) < 58 || Math.abs(distanceX) < Math.abs(distanceY) * 1.35) return;
    moveDeck(distanceX > 0 ? -1 : 1);
  }, [moveDeck]);

  const selectStage = useCallback((index: number) => {
    setActiveStage((index + 4) % 4);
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

      if (currentSlide === 2) {
        if (event.key === "ArrowLeft" && activeStage === 0) {
          event.preventDefault();
          goToSlide(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          selectStage(activeStage - 1);
        }
        if ((event.key === "ArrowRight" || event.key === " ") && activeStage === 3) {
          event.preventDefault();
          goToSlide(3);
        } else if (event.key === "ArrowRight" || event.key === " ") {
          event.preventDefault();
          selectStage(activeStage + 1);
        }
        return;
      }

      if (currentSlide === 3) {
        if (event.key === "ArrowLeft" && activeStage === 0) {
          event.preventDefault();
          goToSlide(2);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          selectStage(activeStage - 1);
        }
        if ((event.key === "ArrowRight" || event.key === " ") && activeStage === 3) {
          event.preventDefault();
          goToSlide(4);
        } else if (event.key === "ArrowRight" || event.key === " ") {
          event.preventDefault();
          selectStage(activeStage + 1);
        }
        return;
      }

      if (currentSlide === 4) {
        if (event.key === "ArrowLeft" && activeStage === 0) {
          event.preventDefault();
          goToSlide(3);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          selectStage(activeStage - 1);
        }
        if ((event.key === "ArrowRight" || event.key === " ") && activeStage === 3) {
          event.preventDefault();
          goToSlide(5);
        } else if (event.key === "ArrowRight" || event.key === " ") {
          event.preventDefault();
          selectStage(activeStage + 1);
        }
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToSlide(4);
      }
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        goToSlide(1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeStage, changeLanguage, currentSlide, enterFullscreen, goToSlide, moveGallery, selectStage, selectedIndex]);

  const transitionCurtain = (
    <div className={`transition-curtain ${transitionPhase}`} aria-hidden="true">
      <span className="curtain-number">{String(transitionTarget ?? currentSlide).padStart(2, "0")}</span>
      <p>{
        transitionTarget === 1
          ? (currentSlide === 5 ? endingText.transitionHome : storyText.transitionBack)
          : transitionTarget === 2 && currentSlide === 3
            ? accentText.transitionBack
            : transitionTarget === 3 && currentSlide === 4
              ? tblText.transitionBack
              : transitionTarget === 3
                ? accentText.transitionForward
                : transitionTarget === 4 && currentSlide === 5
                  ? endingText.transitionBack
                  : transitionTarget === 4
                    ? tblText.transitionForward
                    : transitionTarget === 5
                      ? endingText.transitionForward
                      : text.next
      }</p>
    </div>
  );

  const mobileDeckNav = (
    <nav className="mobile-deck-nav" aria-label={mobileNavigationCopy[language].hint}>
      <button type="button" onClick={() => moveDeck(-1)} disabled={currentSlide === 1} aria-label={mobileNavigationCopy[language].previous}>←</button>
      <span><b>{String(currentSlide).padStart(2, "0")} / 05</b><i>{mobileNavigationCopy[language].hint}</i></span>
      <button type="button" onClick={() => moveDeck(1)} aria-label={mobileNavigationCopy[language].next}>{currentSlide === 5 ? "↺" : "→"}</button>
    </nav>
  );

  if (currentSlide === 5) {
    return (
      <main className="presentation-shell">
        <section className={`end-slide ${switching ? "is-switching" : ""}`} data-language={language} ref={slideRef} aria-label={endingText.slideAria} onTouchStart={handleDeckTouchStart} onTouchEnd={handleDeckTouchEnd}>
          <div className="end-collage">
            <figure className="end-photo end-photo-one"><Image src="/images/journey-05-crowd.webp" alt={endingText.imageAltOne} fill priority sizes="(max-width: 900px) 55vw, 34vw" /></figure>
            <figure className="end-photo end-photo-two"><Image src="/images/journey-02-team-talk.webp" alt={endingText.imageAltTwo} fill sizes="(max-width: 900px) 46vw, 24vw" /></figure>
            <figure className="end-photo end-photo-three"><Image src="/images/journey-24-river-night-poster.webp" alt={endingText.imageAltThree} fill sizes="(max-width: 900px) 46vw, 22vw" /></figure>
            <figure className="end-photo end-photo-four"><Image src="/images/umt-port-logistics.webp" alt={endingText.imageAltFour} fill sizes="(max-width: 900px) 46vw, 23vw" /></figure>
            <figure className="end-photo end-photo-five"><Image src="/images/journey-06-play.webp" alt={endingText.imageAltFive} fill sizes="(max-width: 900px) 34vw, 17vw" /></figure>
            <figure className="end-photo end-photo-six"><Image src="/images/journey-14-van-team.webp" alt={endingText.imageAltSix} fill sizes="(max-width: 900px) 34vw, 17vw" /></figure>
            <figure className="end-photo end-photo-seven"><Image src="/images/journey-18-activity-poster.webp" alt={endingText.imageAltSeven} fill sizes="(max-width: 900px) 34vw, 17vw" /></figure>
            <figure className="end-photo end-photo-eight"><Image src="/images/journey-11-classroom-duo.webp" alt={endingText.imageAltEight} fill sizes="(max-width: 900px) 34vw, 17vw" /></figure>
            <div className="end-collage-wash" aria-hidden="true" />
          </div>

          <header className="end-header">
            <button className="end-brand" type="button" onClick={() => goToSlide(4)} aria-label={endingText.backToSlide}><span className="brand-mark">TH</span><span>FIELD NOTES</span></button>
            <div className="end-tools">
              <span>{endingText.closingChapter}</span>
              <div className="end-language-switcher" aria-label={text.language}>
                {languages.map((item) => <button className={language === item.id ? "active" : ""} key={item.id} type="button" onClick={() => changeLanguage(item.id)} aria-label={item.longLabel} aria-pressed={language === item.id}>{item.label}</button>)}
              </div>
              <button className="end-fullscreen" type="button" onClick={enterFullscreen} aria-label={text.fullscreen} title={text.fullscreen}>⛶</button>
            </div>
          </header>

          <article className="end-content">
            <div className="end-chapter"><span>05</span><i /> <b>05</b></div>
            <p className="end-kicker">{endingText.fieldNote}</p>
            <h1><span>{endingText.titleLead}</span><em>{endingText.titleAccent}</em></h1>
            <p className="end-subtitle">{endingText.subtitle}</p>

            <div className="end-lessons" aria-label={endingText.fourLessons}>
              <span><i>01</i>{endingText.lessonOne}</span>
              <span><i>02</i>{endingText.lessonTwo}</span>
              <span><i>03</i>{endingText.lessonThree}</span>
              <span><i>04</i>{endingText.lessonFour}</span>
            </div>

            <div className="end-direction"><span>{endingText.fourLessons}</span><i /><b>{endingText.oneDirection}</b></div>
            <button className="end-replay" type="button" onClick={() => goToSlide(1)}><span>{endingText.replay}</span><i aria-hidden="true">↺</i></button>
          </article>

          <div className="end-thanks" aria-hidden="true"><span>{endingText.thankYou}</span><i>✦</i></div>

          <footer className="end-footer">
            <button type="button" onClick={() => goToSlide(4)}><span>←</span> {endingText.back}</button>
            <nav className="end-progress" aria-label={endingText.slideProgress}><b>05</b><span><i /></span><em>05</em></nav>
            <p><kbd>←</kbd><kbd>→</kbd> {endingText.explore}</p>
          </footer>

          {mobileDeckNav}
          {transitionCurtain}
        </section>
      </main>
    );
  }

  if (currentSlide === 4) {
    const stageParagraphs = sustainabilityStage.body.split("\n\n");

    return (
      <main className="presentation-shell">
        <section className={`tbl-slide ${switching ? "is-switching" : ""}`} data-language={language} ref={slideRef} aria-label={tblText.slideAria} onTouchStart={handleDeckTouchStart} onTouchEnd={handleDeckTouchEnd}>
          <aside className="tbl-visual" aria-label={tblText.visualAria}>
            <div className="tbl-meta"><span>{tblText.fieldNote}</span><span>{tblText.modelLabel}</span></div>

            <figure className="tbl-model-image">
              <Image src="/images/tbl-planet-people-profit.webp" alt={tblText.tblImageAlt} fill priority sizes="(max-width: 900px) 100vw, 14vw" />
              <figcaption><b>{tblText.zoomLabel}</b><span>{tblText.closeUp}</span><i>→</i><span>{tblText.bigPicture}</span></figcaption>
            </figure>

            <figure className="tbl-port-image">
              <Image src="/images/umt-port-logistics.webp" alt={tblText.portImageAlt} fill sizes="(max-width: 900px) 100vw, 42vw" />
              <figcaption><b>{tblText.portLabel}</b><span>{tblText.portCredit}</span></figcaption>
            </figure>
          </aside>

          <article className="tbl-panel">
            <header className="tbl-header">
              <button className="story-brand" type="button" onClick={() => goToSlide(3)} aria-label={tblText.backToSlide}><span className="brand-mark">TH</span><span>FIELD NOTES</span></button>
              <div className="story-tools">
                <span>{tblText.reflectionCycle}</span>
                <div className="story-language-switcher" aria-label={text.language}>
                  {languages.map((item) => <button className={language === item.id ? "active" : ""} key={item.id} type="button" onClick={() => changeLanguage(item.id)} aria-label={item.longLabel} aria-pressed={language === item.id}>{item.label}</button>)}
                </div>
                <button className="story-fullscreen" type="button" onClick={enterFullscreen} aria-label={text.fullscreen} title={text.fullscreen}>⛶</button>
              </div>
            </header>

            <div className="tbl-heading"><p><span>04</span> {tblText.sustainability}</p><h2>{tblText.startWith}<br /><em>{tblText.thePlanet}</em></h2></div>

            <nav className="tbl-stage-tabs" aria-label={tblText.stagesAria}>
              {sustainabilityStages.map((item, index) => (
                <button key={item.id} type="button" className={index === activeStage ? "active" : ""} onClick={() => selectStage(index)} aria-current={index === activeStage ? "step" : undefined}>
                  <span>{item.number}</span><b>{item.label}</b><i />
                </button>
              ))}
            </nav>

            <section className={`tbl-stage-content stage-${sustainabilityStage.id}`} key={`${language}-${sustainabilityStage.id}`} aria-live="polite">
              <div className="tbl-stage-title"><p>{sustainabilityStage.kicker}</p><h3>{sustainabilityStage.title}</h3></div>
              <div className="tbl-stage-body">
                {stageParagraphs.map((paragraph, index) => <p key={`${sustainabilityStage.id}-${index}`}>{paragraph}</p>)}
              </div>
            </section>

            <div className="tbl-takeaway">
              <span aria-hidden="true">◎</span><p>{sustainabilityStage.cue}</p>
              <button type="button" onClick={() => activeStage === sustainabilityStages.length - 1 ? goToSlide(5) : selectStage(activeStage + 1)}>{activeStage === sustainabilityStages.length - 1 ? tblText.nextSlide : `${tblText.next} ${sustainabilityStages[activeStage + 1].label}`}<i aria-hidden="true">→</i></button>
            </div>

            <footer className="tbl-footer">
              <button type="button" onClick={() => goToSlide(3)}><span>←</span> {tblText.back}</button>
              <nav className="tbl-progress" aria-label={tblText.slideProgress}><b>04</b><span><i /></span><em>05</em></nav>
              <p><kbd>←</kbd><kbd>→</kbd> {tblText.explore}</p>
            </footer>
          </article>

          {mobileDeckNav}
          {transitionCurtain}
        </section>
      </main>
    );
  }

  if (currentSlide === 3) {
    return (
      <main className="presentation-shell">
        <section className={`accent-slide ${switching ? "is-switching" : ""}`} data-language={language} ref={slideRef} aria-label={accentText.slideAria} onTouchStart={handleDeckTouchStart} onTouchEnd={handleDeckTouchEnd}>
          <aside className="accent-visual" aria-label={accentText.visualAria}>
            <Image src="/images/journey-10-classroom.webp" alt={accentText.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
            <div className="accent-wash" aria-hidden="true" />
            <div className="accent-meta"><span>{accentText.fieldNote}</span><span><i /> {accentText.signal}</span></div>

            <div className="sound-wave" aria-hidden="true">
              <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
            </div>

            <div className="accent-hero">
              <p>{accentText.heroKicker}</p>
              <h1>{accentText.sameLanguage}<br /><em>{accentText.differentRhythm}</em></h1>
              <div className="listen-mode"><span>{accentText.listenMode}</span><b>{accentText.focus}</b><i>→</i><b>{accentText.adapt}</b><i>→</i><b>{accentText.clarify}</b></div>
            </div>

            <figure className="accent-inset">
              <Image src="/images/journey-02-team-talk.webp" alt={accentText.insetAlt} fill sizes="190px" />
              <figcaption>IT × CULTURE</figcaption>
            </figure>

            <div className="practice-card">
              <p>{accentText.weeklyPlan}</p>
              <div><strong>{accentText.minutes}</strong><span>{accentText.perWeek}</span></div>
              <small>{accentText.accentRegions}</small>
              <ul><li>{accentText.regionIndia}</li><li>{accentText.regionPhilippines}</li><li>{accentText.regionSEA}</li></ul>
            </div>
          </aside>

          <article className="accent-panel">
            <header className="accent-header">
              <button className="story-brand" type="button" onClick={() => goToSlide(2)} aria-label={accentText.backToSlide}><span className="brand-mark">TH</span><span>FIELD NOTES</span></button>
              <div className="story-tools">
                <span>{accentText.reflectionCycle}</span>
                <div className="story-language-switcher" aria-label={text.language}>
                  {languages.map((item) => <button className={language === item.id ? "active" : ""} key={item.id} type="button" onClick={() => changeLanguage(item.id)} aria-label={item.longLabel} aria-pressed={language === item.id}>{item.label}</button>)}
                </div>
                <button className="story-fullscreen" type="button" onClick={enterFullscreen} aria-label={text.fullscreen} title={text.fullscreen}>⛶</button>
              </div>
            </header>

            <div className="accent-heading"><p><span>03</span> {accentText.globalEnglish}</p><h2>{accentText.listenBeyond}<br /><em>{accentText.theTextbook}</em></h2></div>

            <nav className="accent-stage-tabs" aria-label={accentText.stagesAria}>
              {listeningStages.map((item, index) => (
                <button key={item.id} type="button" className={index === activeStage ? "active" : ""} onClick={() => selectStage(index)} aria-current={index === activeStage ? "step" : undefined}>
                  <span>{item.number}</span><b>{item.label}</b><i />
                </button>
              ))}
            </nav>

            <section className="accent-stage-content" key={`${language}-${listeningStage.id}`} aria-live="polite">
              <div><p>{listeningStage.kicker}</p><h3>{listeningStage.title}</h3></div>
              <p>{listeningStage.body}</p>
            </section>

            <div className="accent-takeaway">
              <span aria-hidden="true">≈</span><p>{listeningStage.cue}</p>
              <button type="button" onClick={() => activeStage === listeningStages.length - 1 ? goToSlide(4) : selectStage(activeStage + 1)}>{activeStage === listeningStages.length - 1 ? accentText.nextSlide : `${accentText.next} ${listeningStages[activeStage + 1].label}`}<i aria-hidden="true">→</i></button>
            </div>

            <footer className="accent-footer">
              <button type="button" onClick={() => goToSlide(2)}><span>←</span> {accentText.back}</button>
              <nav className="accent-progress" aria-label={accentText.slideProgress}><b>03</b><span><i /></span><em>05</em></nav>
              <p><kbd>←</kbd><kbd>→</kbd> {accentText.explore}</p>
            </footer>
          </article>

          {mobileDeckNav}
          {transitionCurtain}
        </section>
      </main>
    );
  }

  if (currentSlide === 2) {
    return (
      <main className="presentation-shell">
        <section className={`story-slide ${switching ? "is-switching" : ""}`} data-language={language} ref={slideRef} aria-label={storyText.slideAria} onTouchStart={handleDeckTouchStart} onTouchEnd={handleDeckTouchEnd}>
          <div className="story-film" aria-label={storyText.filmAria}>
            <video autoPlay muted loop playsInline preload="metadata" poster="/images/memory-ride-poster.webp"><source src="/images/memory-ride.mp4" type="video/mp4" /></video>
            <div className="film-wash" aria-hidden="true" />
            <div className="lane-lines" aria-hidden="true"><i /><i /><i /><i /></div>

            <div className="film-meta"><span>{storyText.fieldNote}</span><span className="recording"><i /> {storyText.recording}</span></div>

            <div className="film-title">
              <p><span>!</span> {storyText.moment}</p>
              <h1>{storyText.wrong}<br /><em>{storyText.lane}</em></h1>
              <div className="direction-note">
                <span>{storyText.vietnam}</span><b>{storyText.keepRight}</b><i>→</i>
                <span>{storyText.thailand}</span><b>{storyText.keepLeft}</b><i>←</i>
              </div>
            </div>

            <div className="warning-card" aria-hidden="true"><span className="warning-light"><i /></span><b>{storyText.policeWarning}</b><small>{storyText.ticketAvoided}</small></div>
            <p className="film-caption"><span>13.7563° N</span><span>100.5018° E</span><b>{storyText.filmCaption}</b></p>
          </div>

          <article className="story-panel">
            <header className="story-header">
              <button className="story-brand" type="button" onClick={() => goToSlide(1)} aria-label={storyText.backToSlide}><span className="brand-mark">TH</span><span>FIELD NOTES</span></button>
              <div className="story-tools">
                <span>{storyText.reflectionCycle}</span>
                <div className="story-language-switcher" aria-label={text.language}>
                  {languages.map((item) => <button className={language === item.id ? "active" : ""} key={item.id} type="button" onClick={() => changeLanguage(item.id)} aria-label={item.longLabel} aria-pressed={language === item.id}>{item.label}</button>)}
                </div>
                <button className="story-fullscreen" type="button" onClick={enterFullscreen} aria-label={text.fullscreen} title={text.fullscreen}>⛶</button>
              </div>
            </header>

            <div className="story-heading"><p><span>02</span> {storyText.cultureInMotion}</p><h2>{storyText.fourTurns}<br /><em>{storyText.oneLesson}</em></h2></div>

            <nav className="stage-tabs" aria-label={storyText.stagesAria}>
              {stages.map((item, index) => (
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
              <button type="button" onClick={() => activeStage === stages.length - 1 ? goToSlide(3) : selectStage(activeStage + 1)}>{activeStage === stages.length - 1 ? storyText.nextSlide : `${storyText.next} ${stages[activeStage + 1].label}`}<i aria-hidden="true">→</i></button>
            </div>

            <footer className="story-footer">
              <button type="button" onClick={() => goToSlide(1)}><span>←</span> {storyText.back}</button>
              <nav className="story-progress" aria-label={storyText.slideProgress}><b>02</b><span><i /></span><em>05</em></nav>
              <p><kbd>←</kbd><kbd>→</kbd> {storyText.explore}</p>
            </footer>
          </article>

          {mobileDeckNav}
          {transitionCurtain}
        </section>
      </main>
    );
  }

  return (
    <main className="presentation-shell">
      <section className="intro-slide" data-language={language} ref={slideRef} aria-label="Thailand — slide 1 of 5" onTouchStart={handleDeckTouchStart} onTouchEnd={handleDeckTouchEnd}>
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
          <div className="gallery-meta">
            <div><strong>{text.galleryTitle}</strong><span>{text.galleryHint}</span></div>
            <nav className="gallery-page-controls" aria-label={text.galleryTitle}>
              <button type="button" onClick={() => setGalleryPage((page) => Math.max(0, page - 1))} disabled={galleryPage === 0} aria-label={text.previous}>←</button>
              <span>{String(galleryPage + 1).padStart(2, "0")} / {String(galleryPageCount).padStart(2, "0")}</span>
              <button type="button" onClick={() => setGalleryPage((page) => Math.min(galleryPageCount - 1, page + 1))} disabled={galleryPage === galleryPageCount - 1} aria-label={text.nextMedia}>→</button>
            </nav>
          </div>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <button
                className={`gallery-tile ${index % 9 === 0 ? "featured" : ""} ${Math.floor(index / 9) === galleryPage ? "page-active" : "page-hidden"}`}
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
        <nav className="slide-progress" aria-label="Slide progress"><span className="current">01</span><span className="track"><i /></span><span>05</span></nav>
        <button className="navigation-hint" type="button" onClick={() => goToSlide(2)} aria-label={text.next}><kbd>→</kbd> / <kbd>SPACE</kbd></button>
        {selectedIndex === null && mobileDeckNav}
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
