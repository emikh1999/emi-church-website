import type { PageCard, PageContent } from './content-page';
import { churchInfo } from './church-info';
import { taichungAddress, taichungLine } from './primary-pages';

const calendarCards = [
  ['健康界線高手', '1/4–2/22'],
  ['關係溝通達人', '3/1–3/29'],
  ['為何信耶穌', '4/5–4/26'],
  ['心靈健康滿足', '5/3–5/31'],
  ['從基督徒到門徒', '6/7–7/26'],
  ['性不性由你', '8/2–8/30'],
  ['希伯來書', '9/6–9/27'],
  ['聆聽神聲音', '10/4–10/25'],
  ['以賽亞書', '11/1–11/29'],
  ['聖誕佳音', '12/6–12/27'],
].map(([title, dates], index): PageCard => ({
  title,
  text: `${dates}｜週日 10:30`,
  image: { src: `images/pages/series-${String(index + 1).padStart(2, '0')}.jpg`, alt: `「${title}」講道海報`, poster: true },
}));

const courses = [
  '101　探索我的教會', '201　探索我的信仰', '301　培養我的品格',
  '401　發展我的關係', '501　發掘我的服事與恩賜', '601　發掘我的使命',
];

const christmas = {
  src: 'images/pages/christmas-event.jpg',
  alt: '2026「聖誕・愛的奇蹟」活動海報，場次與地點列於下方',
  poster: true,
};

const christmasCards: PageCard[] = [
  { title: '嘉義場', text: '12/19（六）18:00–19:30｜嘉義市西區中正路658號後棟1樓' },
  { title: '高雄場', text: `12/20（日）14:30–16:00｜${churchInfo.address}`, link: { label: '高雄活動資訊', path: '/events/kaohsiung' } },
  { title: '台中場', text: `12/20（日）14:00–15:30｜${taichungAddress}`, link: { label: '台中活動資訊', path: '/events/taichung' } },
  { title: '台北場', text: '12/25（五）14:00–15:30｜台北市中正區忠孝西路一段50號 B3 樓，小樹屋 304 房' },
];

export const ministryPages: Record<string, PageContent> = {
  events: {
    title: '活動預告', category: '教會活動',
    intro: '查看各城市的活動，以及 EMI 教會在主日聚會之外的交流與外展。',
    image: christmas,
    links: [{ label: '高雄活動', path: '/events/kaohsiung' }, { label: '台中活動', path: '/events/taichung' }],
    sections: [
      { title: '2026 聖誕・愛的奇蹟', cards: christmasCards },
      { title: '詢問活動', paragraphs: ['如果你有活動、場地或參加方式的問題，請聯絡 EMI 台灣。'], links: [{ label: '查看聯絡方式', path: '/contact' }] },
    ],
  },
  'events/kaohsiung': {
    title: '高雄活動', category: '活動預告',
    intro: '查看 EMI 高雄的節慶聚會與外展活動。活動如有異動，以高雄教會的公告為準。',
    image: christmas,
    links: [{ label: '所有活動', path: '/events' }],
    sections: [{
      title: '2026 聖誕・愛的奇蹟｜高雄場',
      facts: [{ label: '時間', value: '12/20（日）14:30–16:00' }, { label: '地點', value: churchInfo.address }],
      links: [{ label: '查看高雄交通', path: '/kaohsiung/directions' }, { label: '聯絡高雄教會', href: churchInfo.line }],
    }],
  },
  'events/taichung': {
    title: '台中活動', category: '活動預告',
    intro: '查看 EMI 台中的節慶聚會與外展活動。活動如有異動，以台中教會的公告為準。',
    image: christmas,
    links: [{ label: '所有活動', path: '/events' }],
    sections: [{
      title: '2026 聖誕・愛的奇蹟｜台中場',
      facts: [{ label: '時間', value: '12/20（日）14:00–15:30' }, { label: '地點', value: taichungAddress }],
      links: [{ label: '查看台中交通', path: '/taichung/directions' }, { label: '聯絡台中教會', href: taichungLine }],
    }],
  },
  calendar: {
    title: '高雄講道時間表', category: '主日講道',
    intro: '透過系列信息一起讀聖經、思考信仰如何進入日常。高雄主日週日上午 10:30 開始。',
    links: [{ label: '高雄聚會資訊', path: '/', fragment: 'visit' }, { label: '台中講道時間表', path: '/taichung/calendar' }],
    sections: [{
      title: '2026 講道系列',
      paragraphs: ['日期範圍依原站海報整理，每週主題見各系列海報。'],
      cards: calendarCards,
    }],
  },
  'taichung/calendar': {
    title: '台中講道時間表', category: '主日講道',
    intro: '台中主日每週日上午 10:30 開始。以下是台中原站列出的 2026 講道系列。',
    links: [{ label: '台中聚會資訊', path: '/taichung' }, { label: '高雄講道時間表', path: '/calendar' }],
    sections: [{
      title: '2026 講道系列',
      paragraphs: ['日期範圍依原站海報整理，每週主題見各系列海報。'],
      cards: calendarCards,
    }],
  },
  'kaohsiung/groups': {
    title: '高雄小組生活', category: 'EMI 高雄',
    intro: '小組是一個可以分享近況、查考聖經、建立友誼的地方。第一次參加也歡迎先和教會聯絡。',
    image: { src: 'images/pages/kaohsiung-groups.jpg', alt: 'EMI 高雄小組活動紀錄' },
    sections: [{
      title: '每週聚會時段',
      facts: [
        { label: '週二', value: '19:30–21:00' }, { label: '週三', value: '19:30–21:00' },
        { label: '週四', value: '19:30–21:00' }, { label: '週六', value: '15:00–16:30' },
      ],
      links: [{ label: '了解如何加入高雄小組', path: '/kaohsiung/groups/join' }],
    }],
  },
  'taichung/groups': {
    title: '台中小組生活', category: 'EMI 台中',
    intro: '在小組中一起分享生活、聆聽彼此，也在對話中讀聖經。',
    image: { src: 'images/pages/taichung-groups.jpg', alt: 'EMI 台中小組活動紀錄' },
    sections: [{
      title: '每週聚會時段',
      facts: [{ label: '週三', value: '19:30–21:00' }, { label: '週日', value: '12:00–13:30' }],
      links: [{ label: '了解如何加入台中小組', path: '/taichung/groups/join' }],
    }],
  },
  'kaohsiung/courses': {
    title: '高雄裝備課程', category: '信仰學習',
    intro: 'EMI 以六個階段陪伴大家從認識信仰開始，逐步探索關係、恩賜與生命使命。',
    sections: [{
      title: '六個學習階段',
      points: courses,
      paragraphs: ['課程原站列為下午 1:30 開始。實際開課日期與地點請向高雄教會確認。'],
      links: [{ label: '了解高雄課程報名方式', path: '/kaohsiung/courses/register' }],
    }],
  },
  'taichung/courses': {
    title: '台中裝備課程', category: '信仰學習',
    intro: '台中教會的六階段課程涵蓋信仰、品格、關係、服事與使命。現行開課安排請以台中教會公告為準。',
    sections: [{
      title: '六個學習階段',
      points: courses,
      paragraphs: ['原站列出的是 2022 年課程架構，開課日期請透過台中教會確認。'],
      links: [{ label: '了解台中課程報名方式', path: '/taichung/courses/register' }],
    }],
  },
  'kaohsiung/directions': {
    title: '高雄教會交通資訊', category: '聚會地點',
    intro: '高雄主日頁與近期活動海報列出前鎮區地址。原站另有舊地圖列出不同地址，出發前請以教會最新公告為準。',
    sections: [{
      title: '高雄主日頁所列地點',
      facts: [{ label: '地點', value: churchInfo.address }, { label: '捷運', value: churchInfo.transit }, { label: '主日', value: churchInfo.gatheringTime }],
      links: [{ label: '透過高雄 LINE 確認', href: churchInfo.line }, { label: '用地圖查看前鎮區地址', href: churchInfo.directionsUrl }],
    }],
  },
  'taichung/directions': {
    title: '台中教會交通資訊', category: '聚會地點',
    intro: '台中教會位於西區台灣大道二段，主日聚會在每週日早上舉行。',
    sections: [{
      title: '台中主日聚會地點',
      facts: [{ label: '地點', value: taichungAddress }, { label: '主日', value: churchInfo.gatheringTime }],
      links: [
        { label: '查看台中教會', path: '/taichung' },
        { label: '開啟台中教會地圖', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(taichungAddress)}` },
      ],
    }],
  },
  contact: {
    title: '聯絡 EMI 教會', category: '聯絡我們',
    intro: '對主日、活動、小組或課程有問題，都可以聯絡各地教會。台灣總會也提供電子郵件聯絡。',
    sections: [{
      title: '官方聯絡方式',
      facts: [{ label: '電子郵件', value: 'info@emitaiwan.org' }],
      links: [
        { label: '寫信給 EMI 台灣', href: 'mailto:info@emitaiwan.org' },
        { label: '高雄官方 LINE', href: churchInfo.line },
        { label: '台中官方 LINE', href: taichungLine },
        { label: '查看其他城市', path: '/locations/city-groups' },
      ],
    }],
  },
  ...Object.fromEntries(
    ([
      { key: 'kaohsiung', city: '高雄', line: churchInfo.line },
      { key: 'taichung', city: '台中', line: taichungLine },
    ]).flatMap(({ key, city, line }) => [
      [`${key}/groups/join`, {
        title: `加入${city}小組`, category: '小組參與',
        intro: '先查看聚會時段，再透過官方 LINE 留下希望被稱呼的名字與方便參加的時段。教會會與你確認小組安排。',
        sections: [{
          title: '聯絡與時段',
          links: [{ label: `${city}小組時段`, path: `/${key}/groups` }, { label: `聯絡${city}教會`, href: line }],
        }],
      } satisfies PageContent],
      [`${key}/courses/register`, {
        title: `${city}裝備課程報名`, category: '課程參與',
        intro: '可透過官方 LINE 詢問有興趣的課程編號、開課日期與參加方式，由教會協助確認安排。',
        sections: [{
          title: '聯絡與課程',
          links: [{ label: `${city}裝備課程內容`, path: `/${key}/courses` }, { label: `聯絡${city}教會`, href: line }],
        }],
      } satisfies PageContent],
    ]),
  ),
};
