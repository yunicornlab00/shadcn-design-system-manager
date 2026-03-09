import type { Meta, StoryObj } from '@storybook/react-vite'
import { useToast } from '@/hooks/use-toast'
import { Toaster } from '@/components/ui/toaster'
import { Button } from '@/components/ui/button'

const meta: Meta = {
  title: 'Feedback/Toast',
  component: Toaster,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => {
    const ToastDemo = () => {
      const { toast } = useToast()
      return (
        <>
          <Button
            onClick={() =>
              toast({
                title: 'Scheduled',
                description: 'Friday, February 10, 2023 at 5:57 PM',
              })
            }
          >
            Show Toast
          </Button>
          <Toaster />
        </>
      )
    }
    return <ToastDemo />
  },
}
