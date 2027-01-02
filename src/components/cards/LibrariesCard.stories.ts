import type { Meta, StoryObj } from '@storybook/vue3'
import { within, expect } from 'storybook/test'
import { cardWidthDecorator, mockDateSetup } from './storybook_utils'
import LibrariesCard from './LibrariesCard.vue'

const meta = {
  title: 'Cards/LibrariesCard',
  component: LibrariesCard,
  tags: ['autodocs'],
  decorators: [cardWidthDecorator],
} satisfies Meta<typeof LibrariesCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...mockDateSetup(new Date(2026, 8, 16, 17, 0, 0)),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('1:30:00')).toBeInTheDocument()
    await expect(canvas.getByText('Closed')).toBeInTheDocument()
  },
}
