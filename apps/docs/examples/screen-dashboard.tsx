import {
  Avatar,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  NativeSelect,
  NativeSelectOption,
  StatTile,
} from '@wolfje/luntra-ui'
import { Chart } from '@wolfje/luntra-ui/chart'
import { useState } from 'react'

const visitors = [
  { month: 'Jan', desktop: 4200, mobile: 2900, tablet: 900 },
  { month: 'Feb', desktop: 4450, mobile: 3200, tablet: 950 },
  { month: 'Mar', desktop: 4700, mobile: 3600, tablet: 1000 },
  { month: 'Apr', desktop: 4600, mobile: 3900, tablet: 980 },
  { month: 'May', desktop: 4900, mobile: 4300, tablet: 1020 },
  { month: 'Jun', desktop: 5100, mobile: 4800, tablet: 1100 },
  { month: 'Jul', desktop: 4800, mobile: 5200, tablet: 1250 },
  { month: 'Aug', desktop: 4500, mobile: 5400, tablet: 1300 },
  { month: 'Sep', desktop: 5300, mobile: 5600, tablet: 1080 },
  { month: 'Oct', desktop: 5700, mobile: 6200, tablet: 1010 },
  { month: 'Nov', desktop: 6100, mobile: 6900, tablet: 990 },
  { month: 'Dec', desktop: 5800, mobile: 7400, tablet: 1050 },
]

const devices = [
  { key: 'desktop', label: 'Desktop' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'tablet', label: 'Tablet' },
]

const sources = [
  { source: 'Search', visits: 5700 },
  { source: 'Direct', visits: 3420 },
  { source: 'Social', visits: 2565 },
  { source: 'Email', visits: 1710 },
  { source: 'Referral', visits: 855 },
]

const news = [
  { who: 'Ada Moss', role: 'Design', what: 'moved Checkout redesign to Live', when: '9 min ago' },
  {
    who: 'Jonas Kerr',
    role: 'Engineering',
    what: 'asked for a review of Team invites',
    when: '2 hours ago',
  },
  { who: 'Rosa Tan', role: 'Marketing', what: 'finished the launch email', when: 'Yesterday' },
  { who: 'Lena Voss', role: 'Web', what: 'reported a delay in Search index', when: 'Yesterday' },
]

const periods = { '3': 'Last 3 months', '6': 'Last 6 months', '12': 'This year' }

const ScreenDashboardExample = () => {
  const [period, setPeriod] = useState('12')
  const shown = visitors.slice(-Number(period))
  const all = visitors.map(({ desktop, mobile, tablet }) => desktop + mobile + tablet)

  return (
    <div className="grid grid-cols-1 gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-title">Dashboard</h1>
        <NativeSelect
          aria-label="Period"
          value={period}
          onChange={({ currentTarget }) => setPeriod(currentTarget.value)}
          className="w-44 max-md:w-full"
        >
          {Object.entries(periods).map(([months, label]) => (
            <NativeSelectOption key={months} value={months}>
              {label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-5">
        <StatTile
          label="Visitors in December"
          value={14250}
          change={0.019}
          period="since November"
          trend={all}
        />
        <StatTile
          label="Orders"
          value={412}
          change={0.064}
          period="since November"
          trend={[310, 322, 351, 340, 368, 371, 387, 412]}
        />
        <StatTile
          label="Failed payments"
          value={12}
          change={-0.25}
          goodWhen="down"
          period="since November"
          trend={[21, 18, 22, 17, 19, 14, 16, 12]}
        />
        <StatTile
          label="Answer time"
          value="4.2 h"
          change={0.6}
          formatChange={(change) => `${change} h`}
          goodWhen="down"
          period="since November"
          trend={[3.9, 3.7, 3.8, 3.5, 3.6, 3.4, 3.6, 4.2]}
        />
      </div>
      <Chart
        type="line"
        level={2}
        title="Visitors by device"
        description="Per month, 2026"
        data={shown}
        x="month"
        xLabel="Month"
        series={devices}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <Chart
          type="donut"
          level={2}
          title="Where visitors come from"
          description="Visits in December 2026"
          data={sources}
          x="source"
          xLabel="Source"
          series={[{ key: 'visits', label: 'Visits' }]}
        />
        <Card>
          <CardHeader>
            <CardTitle level={2} className="text-ui">
              Latest news
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-1">
              {news.map(({ who, role, what, when }) => (
                <li key={what}>
                  <Item size="sm" className="px-0">
                    <ItemMedia>
                      <Avatar name={who} size="sm" aria-hidden="true" />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle className="whitespace-normal">
                        <span>
                          <HoverCard>
                            <HoverCardTrigger>{who}</HoverCardTrigger>
                            <HoverCardContent aria-label={`About ${who}`}>
                              <strong className="block font-semibold">{who}</strong>
                              <span className="text-caption text-ink-muted">{role}</span>
                            </HoverCardContent>
                          </HoverCard>{' '}
                          {what}
                        </span>
                      </ItemTitle>
                      <ItemDescription>{when}</ItemDescription>
                    </ItemContent>
                  </Item>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ScreenDashboardExample
