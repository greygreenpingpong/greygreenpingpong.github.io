import type { Lang } from '../i18n/ui';

export const ekImages = {
  wide: '/images/ek/banner.jpg',
  square: '/images/ek/square.jpg',
};

export interface EKContent {
  fullTitle: string;
  bannerAlt: string;
  opening: { lead: string; lines: string[] };
  about: { heading: string; paragraphs: string[] };
  pilot: {
    kicker: string;
    heading: string;
    intro: string;
    facts: { value: string; label: string }[];
    activities: string[];
    closing: string;
  };
  next: { heading: string; items: { title: string; text: string }[] };
  closing: string;
  credits: {
    label: string;
    teamLabel: string;
    team: string[];
    partnersLabel: string;
    partners: string[];
    fundedLabel: string;
    funder: string;
  };
}

const team = ['梁海頤 Alysa Leung', '俞若玫 Cally Yu', '周亮 Jamie Chau'];

export const ekContent: Record<Lang, EKContent> = {
  'zh-hk': {
    fullTitle: '身知年華：長者創意舞動',
    bannerAlt: '《身知年華：長者創意舞動》主視覺：起舞的身體與伸出的手，背景是屋邨的樓梯與走廊，一條粉紅絲帶在其間穿梭。',
    opening: {
      lead: '身體，記得的比我們想像中多。',
      lines: [
        '一個轉身，是上班趕路的那條街；',
        '一下拍手，是哄孩子入睡的節拍；',
        '一段舞步，藏着一整段人生。',
      ],
    },
    about: {
      heading: '關於計劃',
      paragraphs: [
        '《身知年華：長者創意舞動》是一個以創意舞動及身心動作（somatic movement）為核心的社區藝術計劃。',
        '年紀漸長，從不代表停下腳步。在香港這個高齡社會，我們相信長者不只是被照顧的對象，更是仍在探索、仍在創造的舞者。',
        '當孤單與焦慮來敲門，就讓身體先開口——重新認識自己，也重新牽起身邊的人。',
      ],
    },
    pilot: {
      kicker: '首個試點',
      heading: '《身知年華．安「身」之所》',
      intro: '彩虹邨的走廊、球場與街角，盛載着幾代街坊的日常。',
      facts: [
        { value: '15', label: '位彩虹邨及鄰近社區的老友記' },
        { value: '20', label: '節工作坊' },
      ],
      activities: ['用身體說故事', '用動作記下回憶', '學習表演', '親手設計屬於自己的舞衣'],
      closing: '在熟悉的人與物之間，跳出一個叫「家」的地方。',
    },
    next: {
      heading: '之後……',
      items: [
        { title: '紀錄片', text: '這段旅程將拍成紀錄片公開放映，留住每一個動人的瞬間。' },
        { title: '獨舞與群舞', text: '老友記亦會親身起舞——有屬於自己的獨舞，也有並肩同行的群舞。' },
        { title: '培訓與分享', text: '我們會舉辦培訓工作坊及分享會，讓這些舞步走出彩虹邨，走進更多社區。' },
      ],
    },
    closing: '年華會流走，但身體會記得。',
    credits: {
      label: '計劃團隊及合作機構',
      teamLabel: '計劃團隊',
      team,
      partnersLabel: '合作機構',
      partners: [
        '循道衛理楊震社會服務處彩虹長者綜合服務中心',
        '九龍城浸信會彩坪閱覽室',
        '嶺南大學文化研究系',
      ],
      fundedLabel: '資助',
      funder: '社區伙伴',
    },
  },
  en: {
    fullTitle: 'Embodied Knowing: Creative Dance in Later Life',
    bannerAlt: 'Key visual for Embodied Knowing: a dancing body and open hands against the staircases and corridors of a housing estate, with a pink ribbon weaving through.',
    opening: {
      lead: 'Our bodies remember more than we think.',
      lines: [
        'A turn: the street once hurried down in youth.',
        'A clap: the rhythm that lulled a child to sleep.',
        'A dance step: a whole life, folded inside.',
      ],
    },
    about: {
      heading: 'About the project',
      paragraphs: [
        '“Embodied Knowing: Creative Dance in Later Life” is a community arts project rooted in creative dance and somatic movement.',
        "Growing older never means standing still. In Hong Kong's ageing society, we see older adults not only as people to be cared for, but as dancers still exploring, still creating.",
        'When loneliness and anxiety come knocking, let the body speak first, to rediscover oneself and reconnect with others.',
      ],
    },
    pilot: {
      kicker: 'Our pilot',
      heading: 'The Body Knows Home',
      intro: 'The corridors and courtyards of Choi Hung Estate hold generations of everyday life.',
      facts: [
        { value: '15', label: 'older residents from Choi Hung and nearby' },
        { value: '20', label: 'workshops' },
      ],
      activities: [
        'Telling stories through the body',
        'Writing memories into words',
        'Training in performance',
        'Designing their own costumes',
      ],
      closing: 'Dancing a place called home among familiar neighbours.',
    },
    next: {
      heading: 'What comes next',
      items: [
        { title: 'Documentary', text: 'The journey will become a documentary for public screening, capturing its most moving moments.' },
        { title: 'Solos and group dances', text: 'Our participants will also dance in their own right, with solos of their own and group dances side by side.' },
        { title: 'Training and sharing', text: 'Training workshops and sharing sessions will then carry these steps beyond Choi Hung and into more communities.' },
      ],
    },
    closing: 'Years pass, but the body remembers.',
    credits: {
      label: 'Project team and partners',
      teamLabel: 'Project team',
      team,
      partnersLabel: 'Partners',
      partners: [
        'Yang Memorial Methodist Social Service – Choi Hung Community Centre for Senior Citizens',
        'Kowloon City Baptist Church Choi Ping Reading Room',
        'Department of Cultural Studies, Lingnan University',
      ],
      fundedLabel: 'Funded by',
      funder: 'Partnerships for Community Development',
    },
  },
};
