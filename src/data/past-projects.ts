import type { Lang } from '../i18n/ui';

export type PPType = 'workshop' | 'exhibition' | 'exchange';

export interface PPItem {
  year: string;
  date: string;
  type: PPType;
  seal: string;        /* one character shown in the red seal */
  title: string;
  subtitle?: string;
  text: string;
  meta?: string;
}

export interface PPContent {
  labels: {
    title: string;
    intro: string;
    filterLabel: string;
    all: string;
    workshop: string;
    exhibition: string;
    exchange: string;
    note: string;
  };
  items: PPItem[];
}

export const ppContent: Record<Lang, PPContent> = {
  'zh-hk': {
    labels: {
      title: '過去計劃',
      intro: '自 2014 年起，銀青乒乓與長者和年青人一起畫畫、做木工、縫衣、打鼓、看展覽——一來一回，留下這些片段。',
      filterLabel: '篩選',
      all: '全部',
      workshop: '工作坊',
      exhibition: '展覽',
      exchange: '交流',
      note: '更多舊相片與文字整理中。',
    },
    items: [
      {
        year: '2018', date: '2018 · 01–02', type: 'workshop', seal: '畫',
        title: '銀青自然畫畫班《城市之夜》',
        text: '跟隨畫家陳廣華，一連四節以畫筆描繪城市的夜。',
        meta: '牛棚藝術村 · 55 歲或以上 · 免費',
      },
      {
        year: '2015', date: '2015 · 07', type: 'exhibition', seal: '光',
        title: '穿上會發光的回憶',
        text: '長者與學生及時裝設計師合作，把回憶縫進會發光的衣裳。',
        meta: '青年藝術協會委約 · 賽馬會社區藝術雙年展 · artisTree',
      },
      {
        year: '2015', date: '2015 · 05', type: 'workshop', seal: '像',
        title: '畫班：立體造像',
        text: '從奈良美智的作品出發，用雙手捏出又可愛又有態度的立體人像。',
      },
      {
        year: '2015', date: '2015 · 05', type: 'exchange', seal: '看',
        title: '奈良美智展覽導賞 + 銀髮工作坊',
        text: '一同走進展覽，看畫、談畫，再回到工作坊創作。',
        meta: '亞洲協會香港中心',
      },
      {
        year: '2015', date: '2015 · 03–04', type: 'workshop', seal: '木',
        title: '「青春工藝」木藝工作坊',
        text: '跟龍師傅學木工，鋸、刨、磨，做出屬於自己的木作。',
        meta: '土瓜灣 · 青春工藝',
      },
      {
        year: '2014', date: '2014 · 11', type: 'exhibition', seal: '鼓',
        title: '又鼓又畫',
        text: '以鼓聲與畫筆創作的作品展。',
        meta: '評論刊於《art plus》第 39 期',
      },
      {
        year: '2014', date: '2014 · 01', type: 'exhibition', seal: '笑',
        title: '開口笑',
        text: '銀青乒乓早期的作品展。',
      },
    ],
  },
  en: {
    labels: {
      title: 'Past projects',
      intro: 'Since 2014, Grey and Green Ping Pong has painted, carved, stitched, drummed and gone to exhibitions with elders and young people. Here are some of those moments.',
      filterLabel: 'Filter',
      all: 'All',
      workshop: 'Workshops',
      exhibition: 'Exhibitions',
      exchange: 'Exchanges',
      note: 'More old photos and writing are on the way.',
    },
    items: [
      {
        year: '2018', date: '2018 · 01–02', type: 'workshop', seal: '畫',
        title: '銀青自然畫畫班《城市之夜》', subtitle: 'Nature painting class: Night of the City',
        text: 'Four sessions with painter Chan Kwong-wah, painting the city at night.',
        meta: 'Cattle Depot Artist Village · ages 55+ · free',
      },
      {
        year: '2015', date: '2015 · 07', type: 'exhibition', seal: '光',
        title: 'Glowing Memories', subtitle: '穿上會發光的回憶',
        text: 'Elders worked with students and fashion designers to stitch memories into light-up garments.',
        meta: 'Commissioned by the Youth Arts Foundation · Jockey Club Community Arts Biennale · artisTree',
      },
      {
        year: '2015', date: '2015 · 05', type: 'workshop', seal: '像',
        title: '畫班：立體造像', subtitle: 'Sculpting figures',
        text: 'Inspired by Yoshitomo Nara, participants shaped playful, spirited figures by hand.',
      },
      {
        year: '2015', date: '2015 · 05', type: 'exchange', seal: '看',
        title: '奈良美智展覽導賞 + 銀髮工作坊', subtitle: 'Yoshitomo Nara exhibition visit and workshop',
        text: 'Looking at art and talking about it together, then returning to the studio to make.',
        meta: 'Asia Society Hong Kong Center',
      },
      {
        year: '2015', date: '2015 · 03–04', type: 'workshop', seal: '木',
        title: '「青春工藝」木藝工作坊', subtitle: 'Woodworking workshops',
        text: 'Sawing, planing and sanding with master carpenter Lung to make pieces of their own.',
        meta: '青春工藝, To Kwa Wan',
      },
      {
        year: '2014', date: '2014 · 11', type: 'exhibition', seal: '鼓',
        title: '又鼓又畫', subtitle: 'Drumming and painting',
        text: 'An exhibition of work made with drumbeats and brushes.',
        meta: 'Reviewed in art plus, issue 39',
      },
      {
        year: '2014', date: '2014 · 01', type: 'exhibition', seal: '笑',
        title: '開口笑', subtitle: 'Big Smiles',
        text: 'An early exhibition by Grey and Green Ping Pong.',
      },
    ],
  },
};
