import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Label> = {
  title: 'Inputs/Label',
  component: Label,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Label content',
    },
    htmlFor: {
      control: 'text',
      description: 'The id of the form element the label is associated with',
    },
  },
  args: {
    children: 'Label text',
  },
}

export default meta
type Story = StoryObj<typeof Label>

export const Default: Story = {
  args: {
    children: 'Your email address',
  },
}
