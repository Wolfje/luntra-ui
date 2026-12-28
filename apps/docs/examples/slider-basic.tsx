import { Slider, SliderLabel, SliderValue } from 'luntra-ui'

const SliderBasicExample = () => (
  <Slider defaultValue={60} format={{ style: 'unit', unit: 'percent' }} className="w-full max-w-sm">
    <SliderLabel>Opacity</SliderLabel>
    <SliderValue />
  </Slider>
)

export default SliderBasicExample
