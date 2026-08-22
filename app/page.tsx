"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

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
    slideAria: "Thái Lan — slide 2 trên 4",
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
  },
  th: {
    slideAria: "ประเทศไทย — สไลด์ 2 จาก 4",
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
  },
  en: {
    slideAria: "Thailand — slide 2 of 4",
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
  const [currentSlide, setCurrentSlide] = useState<1 | 2>(1);
  const [activeStage, setActiveStage] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");
  const [transitionTarget, setTransitionTarget] = useState<1 | 2 | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [galleryPage, setGalleryPage] = useState(0);
  const slideRef = useRef<HTMLElement>(null);
  const transitionTimers = useRef<number[]>([]);
  const touchStartX = useRef<number | null>(null);
  const text = copy[language];
  const storyText = storyCopy[language];
  const stages = storyStages[language];
  const stage = stages[activeStage];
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

  const goToSlide = useCallback((nextSlide: 1 | 2) => {
    if (transitioning || nextSlide === currentSlide) return;
    setTransitionTarget(nextSlide);
    setTransitionPhase("enter");
    transitionTimers.current = [
      window.setTimeout(() => {
        setTransitionPhase("hold");
        setCurrentSlide(nextSlide);
        if (nextSlide === 2) setActiveStage(0);
      }, 680),
      window.setTimeout(() => setTransitionPhase("exit"), 780),
      window.setTimeout(() => {
        setTransitionPhase("idle");
        setTransitionTarget(null);
      }, 1500),
    ];
  }, [currentSlide, transitioning]);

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
    <div className={`transition-curtain ${transitionPhase}`} aria-hidden="true">
      <span className="curtain-number">{transitionTarget === 1 ? "01" : "02"}</span>
      <p>{transitionTarget === 1 ? storyText.transitionBack : text.next}</p>
    </div>
  );

  if (currentSlide === 2) {
    return (
      <main className="presentation-shell">
        <section className={`story-slide ${switching ? "is-switching" : ""}`} ref={slideRef} aria-label={storyText.slideAria}>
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
              <button type="button" onClick={() => selectStage(activeStage + 1)}>{activeStage === stages.length - 1 ? storyText.restart : `${storyText.next} ${stages[activeStage + 1].label}`}<i aria-hidden="true">→</i></button>
            </div>

            <footer className="story-footer">
              <button type="button" onClick={() => goToSlide(1)}><span>←</span> {storyText.back}</button>
              <nav className="story-progress" aria-label={storyText.slideProgress}><b>02</b><span><i /></span><em>04</em></nav>
              <p><kbd>←</kbd><kbd>→</kbd> {storyText.explore}</p>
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
