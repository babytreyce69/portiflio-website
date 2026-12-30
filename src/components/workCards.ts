export type Brand = 'mercury' | 'dropbox'

export type WorkCard = {
  id: string
  label: string
  src: string
  tone: 'blue' | 'purple' | 'green' | 'peach' | 'pink'
  brand: Brand
  wide?: boolean
  media?: 'image' | 'video'
  poster?: string
}

export const brandNames: Record<Brand, string> = {
  mercury: 'Mercury',
  dropbox: 'Dropbox',
}

export type Employer = {
  brand: Brand
  name: string
  subtitle: string
  cardHeight: number
}

export const employers: Employer[] = [
  { brand: 'mercury', name: 'Mercury', subtitle: 'Current work', cardHeight: 396 },
  { brand: 'dropbox', name: 'Dropbox', subtitle: '2021 - 2024', cardHeight: 411 },
]

export const logo = (brand: Brand) =>
  `${import.meta.env.BASE_URL}assets/logos/${brand}.svg`

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/work/${name}`

export const workCards: WorkCard[] = [
  {
    id: 'mercury',
    label: 'Upsell banners',
    src: asset('mercury-plus.mp4'),
    poster: asset('mercury-plus-poster.jpg'),
    tone: 'blue',
    brand: 'mercury',
    wide: true,
    media: 'video',
  },
  {
    id: 'phones',
    label: 'Mobile optimized onboarding',
    src: asset('phones.png'),
    tone: 'purple',
    brand: 'mercury',
    wide: true,
  },
  {
    id: 'account',
    label: 'Account redesign',
    src: asset('account.png'),
    tone: 'green',
    brand: 'dropbox',
  },
  {
    id: 'trial',
    label: 'Free trial upsells',
    src: asset('trial.png'),
    tone: 'peach',
    brand: 'dropbox',
  },
  {
    id: 'dropbox',
    label: 'Individual to team upsells',
    src: asset('dropbox.png'),
    tone: 'pink',
    brand: 'dropbox',
    wide: true,
  },
]
