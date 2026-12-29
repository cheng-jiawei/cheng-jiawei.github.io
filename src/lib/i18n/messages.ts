export interface LocaleMessages {
  common: {
    all: string;
    copyToClipboard: string;
  };
  navigation: {
    openMainMenu: string;
  };
  theme: {
    system: string;
    light: string;
    dark: string;
    currentTheme: string;
    cycleTheme: string;
  };
  profile: {
    email: string;
    location: string;
    workAddress: string;
    click: string;
    googleMap: string;
    send: string;
    sendEmail: string;
    researchInterests: string;
    like: string;
    liked: string;
    thanks: string;
    alreadyLikedToday: string;
  };
  home: {
    about: string;
    news: string;
    selectedPublications: string;
    viewAll: string;
    guestbook: string;
  };
  guestbook: {
    subtitle: string;
    namedMode: string;
    anonymousMode: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    errorFallback: string;
    mailtoFallback: string;
    validationName: string;
    validationMessage: string;
    validationEmail: string;
  };
  publications: {
    searchPlaceholder: string;
    filters: string;
    year: string;
    type: string;
    noResults: string;
    abstract: string;
    bibtex: string;
    code: string;
  };
  footer: {
    lastUpdated: string;
    builtWithPrism: string;
  };
}

const en: LocaleMessages = {
  common: {
    all: 'All',
    copyToClipboard: 'Copy to clipboard',
  },
  navigation: {
    openMainMenu: 'Open main menu',
  },
  theme: {
    system: 'System',
    light: 'Light',
    dark: 'Dark',
    currentTheme: 'Current theme',
    cycleTheme: 'Click to cycle theme',
  },
  profile: {
    email: 'Email',
    location: 'Location',
    workAddress: 'Work Address',
    click: 'Click',
    googleMap: 'Google Map',
    send: 'Send',
    sendEmail: 'Send Email',
    researchInterests: 'Research Interests',
    like: 'Like',
    liked: 'Liked',
    thanks: 'Thanks!',
    alreadyLikedToday: 'Already liked within 24h, thanks!',
  },
  home: {
    about: 'About',
    news: 'News',
    selectedPublications: 'Selected Publications',
    viewAll: 'View All',
    guestbook: 'Leave a Message',
  },
  guestbook: {
    subtitle: 'Private message to me only — it will not be published on this page.',
    namedMode: 'With Name',
    anonymousMode: 'Anonymous',
    nameLabel: 'Your Name',
    namePlaceholder: 'How should I address you?',
    emailLabel: 'Email (Optional)',
    emailPlaceholder: 'Leave an email if you would like a reply',
    messageLabel: 'Message',
    messagePlaceholder: 'Feel free to ask a question or say hello...',
    submit: 'Send Message',
    submitting: 'Sending...',
    successTitle: 'Message received!',
    successBody: 'Thank you for reaching out. Your private message has been saved.',
    sendAnother: 'Send another message',
    errorFallback: 'Could not reach the server right now. Your draft is still here — you can also send it via email:',
    mailtoFallback: 'Open in Email Client',
    validationName: 'Please enter your name or switch to Anonymous.',
    validationMessage: 'Please enter a message before sending.',
    validationEmail: 'Please enter a valid email address or leave it blank.',
  },
  publications: {
    searchPlaceholder: 'Search publications...',
    filters: 'Filters',
    year: 'Year',
    type: 'Type',
    noResults: 'No publications found matching your criteria.',
    abstract: 'Abstract',
    bibtex: 'BibTeX',
    code: 'Code',
  },
  footer: {
    lastUpdated: 'Last updated',
    builtWithPrism: 'Built with PRISM',
  },
};

const zh: LocaleMessages = {
  common: {
    all: '全部',
    copyToClipboard: '复制到剪贴板',
  },
  navigation: {
    openMainMenu: '打开主菜单',
  },
  theme: {
    system: '跟随系统',
    light: '浅色',
    dark: '深色',
    currentTheme: '当前主题',
    cycleTheme: '点击切换主题',
  },
  profile: {
    email: '邮箱',
    location: '地址',
    workAddress: '办公地址',
    click: '点击',
    googleMap: '谷歌地图',
    send: '发送',
    sendEmail: '发送邮件',
    researchInterests: '研究兴趣',
    like: '点赞',
    liked: '已点赞',
    thanks: '感谢支持！',
    alreadyLikedToday: '24 小时内已点过赞，感谢支持！',
  },
  home: {
    about: '关于我',
    news: '动态',
    selectedPublications: '精选论文',
    viewAll: '查看全部',
    guestbook: '访客留言',
  },
  guestbook: {
    subtitle: '仅站主私密可见，不会在页面上公开展示。',
    namedMode: '实名留言',
    anonymousMode: '匿名留言',
    nameLabel: '你的称呼',
    namePlaceholder: '怎么称呼你？',
    emailLabel: '回复邮箱（选填）',
    emailPlaceholder: '如需回复可留邮箱，否则可留空',
    messageLabel: '留言内容',
    messagePlaceholder: '欢迎写下你的问题或想说的话...',
    submit: '发送留言',
    submitting: '发送中...',
    successTitle: '留言已收到！',
    successBody: '感谢留言，你的私密消息已保存。',
    sendAnother: '再写一条',
    errorFallback: '当前网络暂时无法连接留言服务，你写的内容已保留，也可以直接改用邮箱发送：',
    mailtoFallback: '用邮箱客户端发送',
    validationName: '请填写称呼，或切换到“匿名留言”。',
    validationMessage: '请先输入留言内容。',
    validationEmail: '请输入有效的邮箱格式，或留空。',
  },
  publications: {
    searchPlaceholder: '搜索论文...',
    filters: '筛选',
    year: '年份',
    type: '类型',
    noResults: '没有找到符合条件的论文。',
    abstract: '摘要',
    bibtex: 'BibTeX',
    code: '代码',
  },
  footer: {
    lastUpdated: '最近更新',
    builtWithPrism: '由 PRISM 构建',
  },
};

export const messages: Record<string, LocaleMessages> = {
  en,
  zh,
};

export function getMessages(locale: string): LocaleMessages {
  return messages[locale] || en;
}
