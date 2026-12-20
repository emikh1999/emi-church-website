const address = '高雄市前鎮區一心二路21號7樓之3';
const mapQuery = encodeURIComponent(address);

export const churchInfo = {
  name: 'EMI 高雄教會',
  gatheringTime: '每週日 10:30–12:00',
  address,
  transit: '捷運紅線・獅甲站',
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  onlineTime: '每週日 10:15 在官方 LINE 公布 YouTube 連結。',
  line: 'https://lin.ee/1BMs8na',
  facebook: 'https://www.facebook.com/emikaohsiung',
  instagram: 'https://www.instagram.com/emikaohsiung',
  youtube: 'https://www.youtube.com/@emitaiwan2734',
  faith: '/faith',
  calendar: '/calendar',
  groups: '/kaohsiung/groups',
  education: '/kaohsiung/courses',
};
