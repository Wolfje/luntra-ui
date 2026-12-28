import { Slider, SliderLabel, SliderValue } from '@wolfje/luntra-ui'

const SliderDisabledExample = () => (
  <Slider disabled defaultValue={30} className="w-full max-w-sm">
    <SliderLabel>Volume</SliderLabel>
    <SliderValue />
  </Slider>
)

export default SliderDisabledExample
