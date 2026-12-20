import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { churchInfo } from './church-info';

@Component({
  selector: 'emi-home-page',
  imports: [RouterLink],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly church = churchInfo;
  protected readonly activities = [
    {
      title: '講道系列',
      description: '透過不同主題一起讀聖經，探索信仰與日常生活的關係。',
      image: 'gathering.jpg',
      imageAlt: '會眾坐在一起參加 EMI 聚會',
      label: '查看講道時間表',
      path: churchInfo.calendar,
    },
    {
      title: '小組生活',
      description: '每週在小組分享生活、查考聖經，也一同參與團契活動。',
      image: 'small-group.jpg',
      imageAlt: '小組成員圍坐交流',
      label: '查看小組資訊',
      path: churchInfo.groups,
    },
    {
      title: '信仰裝備課程',
      description: '從認識教會與信仰開始，逐步探索品格、關係、恩賜與使命。',
      image: 'anniversary.jpg',
      imageAlt: '兩位 EMI 成員在台上拿著麥克風說話',
      label: '查看課程介紹',
      path: churchInfo.education,
    },
    {
      title: '外展活動',
      description: '透過聚會以外的活動認識新朋友，走進社區，把愛帶到城市裡。',
      image: 'outreach.jpg',
      imageAlt: '參與者圍成一圈伸出手臂',
      label: '查看活動預告',
      path: '/events/kaohsiung',
    },
  ];

  protected readonly questions = [
    {
      question: '第一次來教會，聚會大概是什麼樣子？',
      answer: '主日聚會約 90 分鐘，包含輕快的當代敬拜音樂和貼近日常的講道。穿著自在就好。無論你是否有宗教信仰，都可以按自己的步調參與。',
    },
    {
      question: '可以帶孩子、伴侶或朋友一起來嗎？',
      answer: '很歡迎孩子，也歡迎你帶伴侶、朋友或家人一起來。無論你的性別認同、性傾向或家庭樣貌，我們都很高興認識你。',
    },
    {
      question: '我需要介紹自己或公開我的身分嗎？',
      answer: '你可以安靜地參與，也可以只告訴我們希望被怎麼稱呼。要分享多少自己的故事，由你決定。',
    },
  ];

}
