import { http, HttpResponse } from 'msw'

export const MOCK_COUNTRIES = [
  {
    name: { common: 'Canada', official: 'Canada' },
    population: 38005238,
    region: 'Americas',
    subregion: 'Northern America',
    capital: ['Ottawa'],
    flags: { png: 'https://flagcdn.com/w320/ca.png', svg: 'https://flagcdn.com/ca.svg', alt: 'The flag of Canada' },
    cca3: 'CAN',
  },
  {
    name: { common: 'Germany', official: 'Federal Republic of Germany' },
    population: 83240525,
    region: 'Europe',
    subregion: 'Western Europe',
    capital: ['Berlin'],
    flags: { png: 'https://flagcdn.com/w320/de.png', svg: 'https://flagcdn.com/de.svg', alt: 'The flag of Germany' },
    cca3: 'DEU',
  },
  {
    name: { common: 'Japan', official: 'Japan' },
    population: 125836021,
    region: 'Asia',
    subregion: 'Eastern Asia',
    capital: ['Tokyo'],
    flags: { png: 'https://flagcdn.com/w320/jp.png', svg: 'https://flagcdn.com/jp.svg', alt: 'The flag of Japan' },
    cca3: 'JPN',
  },
]

export const handlers = [
  http.get('https://restcountries.com/v3.1/*', () => {
    return HttpResponse.json(MOCK_COUNTRIES)
  }),
]
