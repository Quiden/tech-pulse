import type { Meta, StoryObj } from '@storybook/tanstack-react';

import { Link } from '@tanstack/react-router';
import { expect, fn, within } from 'storybook/test';

import { Button } from './button';

const meta = {
  title: 'common/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onClick: fn(),
    children: 'Button',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Accent: Story = {
  args: {
    theme: 'accent',
  },
  play: async ({ args, canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Button' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Outline: Story = {
  args: {
    theme: 'outline',
  },
};

export const Large: Story = {
  args: {
    size: 'l',
  },
};

export const Medium: Story = {
  args: {
    size: 'm',
  },
};

export const Small: Story = {
  args: {
    size: 's',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button', { name: 'Button' })).toBeDisabled();
  },
};

export const AsChild: Story = {
  args: {
    asChild: true,
    children: <Link to="/about">{'About'}</Link>,
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'About' });

    await expect(link).toHaveAttribute('href', '/about');
    await expect(link).toHaveClass(/button/);
    await expect(within(canvasElement).queryByRole('button')).not.toBeInTheDocument();
  },
};
