'use client'

import { useSyncExternalStore } from 'react'

// A day is text such as `2026-12-28`, without a time zone. These turn it into a `Date` in the
// viewer's own time zone and back, for libraries that need one, so the day never shifts.

export const toDate = (day: string) => {
  const [year = 0, month = 1, date = 1] = day.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, date)
}

export const toDay = (date: Date) =>
  [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

/** The day it is for the person who looks at the page, such as `2026-12-28`. */
export const today = () => toDay(new Date())

const never = () => () => {}

/** Today, or nothing until the browser takes over: a server can be in another day. */
export const useToday = () => useSyncExternalStore(never, today, () => undefined)

/**
 * The language of the page. When it names no region, such as `en`, a visitor who reads that
 * language as `en-GB` gets that one, which settles the first day of the week and the clock.
 */
const pageLanguage = () => {
  const { lang } = document.documentElement
  if (!lang) return navigator.language
  if (lang.includes('-')) return lang
  return navigator.languages.find((one) => one.split('-')[0] === lang) ?? lang
}

export const usePageLanguage = () => useSyncExternalStore(never, pageLanguage, () => 'en')

// From Unicode's CLDR, for browsers that can't tell. The other regions start on Monday.
const sunday =
  'AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW'
const saturday = 'AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY'

/** The first day of the week in a language, where 0 is Sunday. */
export const firstWeekday = (language: string) => {
  const locale = new Intl.Locale(language) as Intl.Locale & {
    getWeekInfo?: () => { firstDay: number }
  }
  if (locale.getWeekInfo) return (locale.getWeekInfo().firstDay % 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6
  const region = locale.maximize().region ?? ''
  return sunday.includes(region) ? 0 : saturday.includes(region) ? 6 : 1
}
