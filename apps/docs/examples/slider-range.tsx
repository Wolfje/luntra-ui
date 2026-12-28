import { Slider, SliderLabel, SliderValue } from '@wolfje/luntra-ui'

const SliderRangeExample = () => (
  <Slider
    defaultValue={[120, 380]}
    max={500}
    step={10}
    minStepsBetweenValues={1}
    format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
    thumbLabels={['Lowest price', 'Highest price']}
    className="w-full max-w-sm"
  >
    <SliderLabel>Price</SliderLabel>
    <SliderValue />
  </Slider>
)

export default SliderRangeExample
