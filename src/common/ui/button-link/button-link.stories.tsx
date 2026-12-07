import type { Meta, StoryObj } from '@storybook/tanstack-react';

import { expect, within } from 'storybook/test';

import { ButtonLink } from './button-link';

const meta = {
  title: 'common/ButtonLink',
  component: ButtonLink,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    to: '/about',
    children: 'Link',
  },
  decorators: [
    (Story) => (
      <div style={{ padding: 16, borderRadius: 8, backgroundColor: 'var(--color-background-inverted)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ButtonLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    theme: 'primary',
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Link' })).toHaveAttribute('href', '/about');
  },
};

export const Secondary: Story = {
  args: {
    theme: 'secondary',
  },
};

export const PrimaryDark: Story = {
  args: {
    theme: 'primary',
  },
  globals: { theme: 'dark' },
};
