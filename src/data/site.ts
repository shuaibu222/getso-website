// Facts that are the same in every language. Words live in src/i18n.
// Phone, email and other social links stay empty until the real ones are confirmed.

export const site = {
  url: 'https://getso.pages.dev',
  phone: '',
  email: '',
  youtube: {
    url: 'https://www.youtube.com/@DrAbdullahiGetso',
    handle: '@DrAbdullahiGetso',
    channelId: 'UCMNemwIpTU_PAAGZwzGW_kw',
  },
  driveFolderId: '154FS7VVzwGpEwFlVyECjLtktGJHvaFQK',
  social: [
    { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@DrAbdullahiGetso' },
    // { name: 'Facebook', icon: 'facebook', url: '' },
    // { name: 'Telegram', icon: 'telegram', url: '' },
    // { name: 'WhatsApp', icon: 'whatsapp', url: '' },
  ],
};

export const nav = [
  { key: 'home', href: '/' },
  { key: 'bio', href: '/#tarihi' },
  { key: 'videos', href: '/bidiyo' },
  { key: 'books', href: '/littattafai' },
  { key: 'contact', href: '/#tuntuba' },
] as const;
