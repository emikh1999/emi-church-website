import type { PageContent } from './content-page';
import { churchInfo } from './church-info';

export const taichungLine = 'https://lin.ee/cmHnNe4';
export const taichungAddress = '台中市西區台灣大道二段2號5樓之2';

export const primaryPages: Record<string, PageContent> = {
  'emi-taiwan': {
    title: 'EMI 台灣', category: 'EMI TAIWAN',
    intro: '歡迎來到 EMI。我們是性別友善的基督信仰群體，盼望每個人都能在教會經驗上帝的愛，找到歸屬感。',
    image: { src: 'images/pages/taiwan.jpg', alt: 'EMI 台灣教會活動紀錄' },
    links: [{ label: '找離你最近的聚會', path: '/locations' }, { label: '認識 EMI', path: '/about' }],
    sections: [
      {
        title: '各地教會與小組',
        cards: [
          { title: 'EMI 高雄', text: churchInfo.gatheringTime, link: { label: '高雄教會', path: '/' } },
          { title: 'EMI 台中', text: churchInfo.gatheringTime, link: { label: '台中教會', path: '/taichung' } },
          { title: '各城市小組', text: '台北、桃園、新竹、嘉義與台南皆有聯絡窗口。', link: { label: '各城市小組資訊', path: '/locations/city-groups' } },
        ],
      },
      {
        title: 'EMI 全球使命', id: 'mission',
        paragraphs: ['EMI 是 2000 年成立的國際宣教機構。EMI 台灣是其中一個分支，與其他地區的教會共同推動性別友善的基督信仰群體。'],
        links: [{ label: '認識 EMI Global', path: '/global' }],
      },
      {
        title: '奉獻', id: 'giving',
        facts: [
          { label: '銀行', value: '中國信託（代號 822）' },
          { label: '帳號', value: '1155-4022-4684' },
          { label: '戶名', value: '發現使命台灣基督教協會' },
        ],
        paragraphs: ['如需年度奉獻收據，請透過官方 LINE 聯絡教會，並依教會指示提供匯款人姓名及帳號末五碼。匯款前可先向教會核對帳戶資料。'],
        links: [{ label: '聯絡教會索取收據', path: '/contact' }],
      },
    ],
  },
  about: {
    title: '關於 EMI 台灣', category: '認識我們',
    intro: '如果你對基督信仰好奇，或曾在信仰群體裡覺得自己被排除，歡迎你來認識我們。你可以按自己的步調參與。',
    image: { src: 'images/pages/about.jpg', alt: 'EMI 台灣原站的教會活動照片' },
    links: [{ label: '閱讀信仰告白', path: '/faith' }, { label: '瀏覽教會相簿', path: '/photos' }],
    sections: [
      {
        title: '我們為什麼聚在一起？',
        paragraphs: [
          '教會讓我們一起探索信仰，也能在日常生活中學習接納、傾聽和照顧彼此。',
          '我們相信上帝的愛對每個人敞開，歡迎不同性別、性傾向、族群、年齡及背景的人參與。',
        ],
      },
      {
        title: '從你感興趣的地方開始',
        cards: [
          { title: '性別友善與多元共融', text: '尊重每個人認識自己、分享故事與參與信仰群體的方式。', link: { label: '認識高雄教會', path: '/', fragment: 'about' } },
          { title: '教會相信什麼', text: '認識 EMI 對聖經、基督和教會的信仰理解。', link: { label: '信仰告白', path: '/faith' } },
          { title: '參加聚會', text: '找適合你的主日聚會或各城市小組。', link: { label: '各地聚會', path: '/locations' } },
        ],
      },
    ],
  },
  locations: {
    title: '各地教會與聚會', category: '聚會地點',
    intro: 'EMI 在高雄、台中和其他城市聚會。選擇地區，即可查看聚會時間、地點和參與方式。',
    sections: [{
      title: '台灣各地的 EMI',
      cards: [
        { title: '高雄教會', text: churchInfo.gatheringTime, image: { src: 'images/kaohsiung/sunday-service.jpg', alt: 'EMI 高雄敬拜聚會' }, link: { label: '查看高雄教會', path: '/' } },
        { title: '台中教會', text: churchInfo.gatheringTime, image: { src: 'images/pages/taichung.jpg', alt: 'EMI 台中教會活動' }, link: { label: '查看台中教會', path: '/taichung' } },
        { title: '各城市小組', text: '台北、桃園、新竹、嘉義與台南。', image: { src: 'images/pages/taipei.jpg', alt: 'EMI 台北小組活動' }, link: { label: '查看各城市小組', path: '/locations/city-groups' } },
        { title: 'EMI Global', text: '認識 EMI 的國際宣教與共融教會使命。', link: { label: '認識 EMI Global', path: '/global' } },
      ],
    }],
  },
  'locations/city-groups': {
    title: 'EMI 各城市小組', category: '各地聚會',
    intro: '除了高雄與台中，EMI 也在其他城市舉辦聚會。各地小組的時間與參與方式如下。',
    links: [{ label: '查看所有教會', path: '/locations' }],
    sections: [{
      title: '聚會時間與聯絡方式',
      cards: [
        { title: '台北', text: '主日 15:00。小組每週二 19:30–21:00。', image: { src: 'images/pages/taipei.jpg', alt: 'EMI 台北聚會紀錄' }, link: { label: '聯絡台北小組', href: 'https://lin.ee/yLDCdRK' } },
        { title: '桃園', text: '聚會安排請向桃園官方 LINE 詢問。', link: { label: '聯絡桃園小組', href: 'https://lin.ee/XIBAXI4' } },
        { title: '新竹', text: '聚會安排請向新竹官方 LINE 詢問。', link: { label: '聯絡新竹小組', href: 'https://lin.ee/yR65HfXp' } },
        { title: '嘉義', text: '小組每週四 19:00–20:30。', image: { src: 'images/pages/chiayi.jpg', alt: 'EMI 嘉義聚會紀錄' }, link: { label: '聯絡嘉義小組', href: 'https://lin.ee/VGKGFtl' } },
        { title: '台南', text: '小組每週六 15:00–16:30。', image: { src: 'images/pages/tainan.jpg', alt: 'EMI 台南聚會紀錄' }, link: { label: '聯絡台南小組', href: 'https://lin.ee/SxDy0jO' } },
      ],
    }],
  },
  taichung: {
    title: 'EMI 台中教會', category: '各地教會',
    intro: '歡迎來台中和我們一起敬拜、認識朋友。無論信仰背景或身分，你都可以自在參與。',
    image: { src: 'images/pages/taichung.jpg', alt: 'EMI 台中教會聚會紀錄' },
    links: [{ label: '查看台中交通方式', path: '/taichung/directions' }, { label: '聯絡台中教會', href: taichungLine }],
    sections: [
      {
        title: '台中主日',
        facts: [
          { label: '聚會時間', value: churchInfo.gatheringTime },
          { label: '聚會地址', value: taichungAddress },
          { label: '線上主日', value: churchInfo.onlineTime },
        ],
        links: [
          { label: '台中 Facebook', href: 'https://www.facebook.com/emitaichung/' },
          { label: '台中 Instagram', href: 'https://www.instagram.com/emitaichung/' },
        ],
      },
      {
        title: '初次來訪',
        points: ['聚會約 90 分鐘，包含當代音樂敬拜和講道。', '穿著自在即可，也歡迎帶孩子、朋友或家人同行。', '我們尊重不同性別、性傾向與家庭樣貌。'],
      },
      {
        title: '小組與課程',
        cards: [
          { title: '台中講道系列', link: { label: '查看主日講道時間表', path: '/taichung/calendar' } },
          { title: '台中小組', link: { label: '查看小組聚會時段', path: '/taichung/groups' } },
          { title: '台中裝備課程', link: { label: '查看課程內容', path: '/taichung/courses' } },
          { title: '台中活動', link: { label: '查看台中活動消息', path: '/events/taichung' } },
        ],
      },
    ],
  },
  global: {
    title: 'EMI Global', category: '全球使命',
    intro: 'Encounter Missions International 是 2000 年成立的國際宣教機構，台灣教會是其中一個分支。',
    sections: [
      { title: '讓更多人有可以安心聚會的地方', paragraphs: ['EMI 致力建立性別友善的共融教會，讓曾在信仰群體被排除的人，也有機會認識上帝的愛，找到歸屬感。'] },
      { title: 'EMI 國際群體', paragraphs: ['EMI 的網絡包含台灣、澳洲、墨西哥及美國等地。'], links: [{ label: '認識 EMI 台灣', path: '/emi-taiwan' }, { label: '查找台灣聚會', path: '/locations' }] },
    ],
  },
  photos: {
    title: 'EMI 教會相簿', category: '教會生活',
    intro: '透過教會聚會、小組與外展活動的記錄，看看 EMI 的日常。',
    sections: [{
      title: '聚會與團契紀錄',
      cards: [
        { title: '高雄敬拜', image: { src: 'images/kaohsiung/sunday-service.jpg', alt: '會眾站立敬拜' } },
        { title: '高雄週年聚會', image: { src: 'images/kaohsiung/anniversary.jpg', alt: '兩位 EMI 成員在週年聚會中分享' } },
        { title: '台中教會活動', image: { src: 'images/pages/taichung.jpg', alt: 'EMI 台中社群活動照片' } },
        { title: '小組生活', image: { src: 'images/kaohsiung/small-group.jpg', alt: '小組成員圍坐交流' } },
        { title: '彩虹與共融', image: { src: 'images/kaohsiung/rainbow-community.jpg', alt: 'EMI 成員在戶外活動拿著彩虹十字架' } },
        { title: '外展活動', image: { src: 'images/kaohsiung/outreach.jpg', alt: '外展活動參與者伸手圍成圓圈' } },
      ],
    }],
  },
};
