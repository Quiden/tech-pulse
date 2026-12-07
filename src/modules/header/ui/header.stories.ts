import type { Meta, StoryObj } from '@storybook/tanstack-react';

import { expect, waitFor, within } from 'storybook/test';

import { Header } from './header';

const meta = {
  title: 'modules/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(await canvas.findByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('light'));
  },
};

export const Dark: Story = {
  globals: { theme: 'dark' },
  play: async () => {
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('dark'));
  },
};

export const Russian: Story = {
  globals: { locale: 'ru' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(await canvas.findByRole('link', { name: 'Главная' })).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: 'О нас' })).toHaveAttribute('href', '/about');
  },
};
