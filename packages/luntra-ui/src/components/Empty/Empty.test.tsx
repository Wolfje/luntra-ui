import { render, screen } from '@testing-library/react'
import { Inbox } from 'lucide-react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Button } from '../Button/Button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from './Empty'

test('says what will be here and offers the first step', async () => {
  const { container } = render(
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <Inbox />
        </EmptyMedia>
        <EmptyTitle level={2}>No projects yet</EmptyTitle>
        <EmptyDescription>Create one to share work with your team.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>New project</Button>
      </EmptyContent>
    </Empty>,
  )
  expect(screen.getByRole('heading', { level: 2, name: 'No projects yet' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'New project' })).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})
