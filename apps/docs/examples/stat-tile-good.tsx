import { StatTile } from '@wolfje/luntra-ui'

const StatTileGoodExample = () => (
  <div className="grid w-full gap-5 md:grid-cols-3">
    <StatTile
      label="Failed payments"
      value={12}
      change={-0.25}
      goodWhen="down"
      period="since last week"
    />
    <StatTile
      label="Answer time"
      value="4.2 hours"
      change={0.6}
      formatChange={(change) => `${change} hours`}
      goodWhen="down"
      period="since last week"
    />
    <StatTile label="Open roles" value={3} change={0} period="since last week" />
  </div>
)

export default StatTileGoodExample
