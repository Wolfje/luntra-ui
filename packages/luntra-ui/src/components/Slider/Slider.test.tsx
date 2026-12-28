import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { sent } from '../../../test/form'
import { Slider, SliderLabel, SliderValue } from './Slider'

// jsdom has no layout, which handles that stay inside the line need before they show.
const inJsdom = { thumbAlignment: 'center' } as const

test('has a name, shows its value and moves with the keyboard', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Slider
        {...inJsdom}
        name="opacity"
        defaultValue={60}
        format={{ style: 'unit', unit: 'percent' }}
      >
        <SliderLabel>Opacity</SliderLabel>
        <SliderValue />
      </Slider>
    </form>,
  )
  const slider = screen.getByRole<HTMLInputElement>('slider', { name: 'Opacity' })
  expect(screen.getByText('60%')).toBeDefined()
  expect(sent()).toEqual([['opacity', '60']])
  expect(await axe(container)).toHaveNoViolations()

  await user.tab()
  expect(document.activeElement).toBe(slider)
  const press = async (key: string) => {
    await user.keyboard(`{${key}}`)
    return slider.value
  }
  expect(await press('ArrowRight')).toBe('61')
  expect(await press('ArrowDown')).toBe('60')
  expect(await press('PageUp')).toBe('70')
  expect(await press('PageDown')).toBe('60')
  expect(await press('Home')).toBe('0')
  expect(await press('End')).toBe('100')
})

test('has a handle for each value, with its own name', async () => {
  const { container } = render(
    <Slider {...inJsdom} defaultValue={[20, 80]} thumbLabels={['Lowest price', 'Highest price']}>
      <SliderLabel>Price</SliderLabel>
      <SliderValue />
    </Slider>,
  )
  expect(screen.getByRole<HTMLInputElement>('slider', { name: 'Lowest price' }).value).toBe('20')
  expect(screen.getByRole<HTMLInputElement>('slider', { name: 'Highest price' }).value).toBe('80')
  expect(screen.getByRole('group', { name: 'Price' })).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})
