import type { Meta, StoryObj } from '@storybook/tanstack-react';

import { Sidebar } from './sidebar';

const meta = {
  title: 'modules/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {};

export const Dark: Story = {
  globals: { theme: 'dark' },
};
