import type { Meta, StoryObj } from '@storybook/vue3'
import { within, expect } from 'storybook/test'
import HeaderTimer from './HeaderTimer.vue'

const meta = {
  title: 'Home/HeaderTimer',
  component: HeaderTimer,
  tags: ['autodocs'],
  decorators: [() => ({
    template: '<div style="background: #1b5e20; padding: 40px; text-align: center"><story /></div>',
  })],
  args: {
    date: 'Friday, February 27',
    live: true,
    inSchool: true,
    countdown: '3:47',
    range: '8:30 – 9:21',
    period: 'Period 1',
    progress: 0.9,
    nextDay: null,
    scheduleType: 'Standard Schedule',
    fullScreenMode: false,
  },
} satisfies Meta<typeof HeaderTimer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('3:47')).toBeInTheDocument()
    await expect(canvas.getByText('Period 1')).toBeInTheDocument()
    await expect(canvas.getByText('9:21')).toBeInTheDocument()
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '90')
  },
}

export const OutOfSchool: Story = {
  args: { inSchool: false, countdown: '3 days', range: '', nextDay: 'School resumes Monday, March 2' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText(/Monday/i)).toBeInTheDocument()
  },
}

export const FullScreen: Story = {
  args: { fullScreenMode: true },
}
