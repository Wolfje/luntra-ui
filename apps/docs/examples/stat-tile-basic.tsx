import { StatTile } from '@wolfje/luntra-ui'

const StatTileBasicExample = () => (
  <div className="grid w-full gap-5 md:grid-cols-2">
    <StatTile
      label="Visitors in December"
      value={14250}
      change={0.019}
      period="since November"
      trend={[9900, 10220, 11250, 11200, 11980, 12910, 13990, 14250]}
    />
    <StatTile
      label="Tablet visitors"
      value={1050}
      change={-0.021}
      period="since November"
      trend={[1100, 1250, 1300, 1080, 1010, 1072, 1050]}
    />
  </div>
)

export default StatTileBasicExample
