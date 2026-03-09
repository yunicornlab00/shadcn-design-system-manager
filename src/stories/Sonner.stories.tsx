import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toaster } from '@/components/ui/sonner'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

const meta: Meta = {
  title: 'Feedback/Sonner',
  component: Toaster,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <>
      <Button onClick={() => toast('Event has been created')}>
        Show Toast
      </Button>
      <Toaster />
    </>
  ),
}
