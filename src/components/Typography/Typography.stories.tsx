import type { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from './Typography';

const meta = {
  title: 'Foundations/Typography',
  component: Typography,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The type library: three roles (heading, text, ui), 17 text styles, one fluid scale. Generated from design/typography.json; change the source, then run npm run type.',
      },
    },
  },
  argTypes: {
    sampleText: {
      control: 'text',
      description: 'Override the sample text (defaults to the style name)',
    },
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    sampleText: '',
    width: 'desktop',
  },
};

export const Desktop: Story = {
  args: {
    width: 'desktop',
  },
  globals: {
    viewport: { value: 'desktop', isRotated: false },
  },
};

export const Mobile: Story = {
  args: {
    width: 'mobile',
  },
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};

export const CustomSample: Story = {
  args: {
    sampleText: 'Science at risk',
    width: 'desktop',
  },
};
