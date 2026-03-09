import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slider } from '@/components/ui/slider'

const meta: Meta<typeof Slider> = {
  title: 'Inputs/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {
    defaultValue: {
      control: 'object',
      description: 'The default value(s) of the slider',
    },
    max: {
      control: 'number',
      description: 'The maximum value',
    },
    min: {
      control: 'number',
      description: 'The minimum value',
    },
    step: {
      control: 'number',
      description: 'The step increment',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the slider is disabled',
    },
  },
  args: {
    max: 100,
    min: 0,
    step: 1,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px] py-4">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Slider>

export const Default: Story = {
  args: {
    defaultValue: [50],
  },
}

export const Range: Story = {
  args: {
    defaultValue: [25, 75],
  },
}
