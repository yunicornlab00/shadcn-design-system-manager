import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from '@/components/ui/progress'

const meta: Meta = {
  title: 'Feedback/Progress',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => <Progress value={60} className="w-[60%]" />,
}

export const Zero: Story = {
  render: () => <Progress value={0} className="w-[60%]" />,
}

export const Full: Story = {
  render: () => <Progress value={100} className="w-[60%]" />,
}
