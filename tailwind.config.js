import { join } from 'path';
import typography from '@tailwindcss/typography';
import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        // Pokemon type colors
        'type-normal': '#A8A878',
        'type-fire': '#F08030',
        'type-water': '#6890F0',
        'type-electric': '#F8D030',
        'type-grass': '#78C850',
        'type-ice': '#98D8D8',
        'type-fighting': '#C03028',
        'type-poison': '#A040A0',
        'type-ground': '#E0C068',
        'type-flying': '#A890F0',
        'type-psychic': '#F85888',
        'type-bug': '#A8B820',
        'type-rock': '#B8A038',
        'type-ghost': '#705898',
        'type-dragon': '#7038F8',
        'type-dark': '#705848',
        'type-steel': '#B8B8D0',
        'type-fairy': '#EE99AC',
      },
      fontFamily: {
        'pokemon': ['Comfortaa', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'pokemon': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
      }
    },
  },
  plugins: [typography, daisyui],
  daisyui: {
    themes: [
      {
        pokemon: {
          'primary': '#3B82F6',
          'primary-focus': '#2563EB',
          'primary-content': '#ffffff',
          'secondary': '#F59E0B',
          'secondary-focus': '#D97706',
          'secondary-content': '#ffffff',
          'accent': '#10B981',
          'accent-focus': '#059669',
          'accent-content': '#ffffff',
          'neutral': '#374151',
          'neutral-focus': '#1F2937',
          'neutral-content': '#ffffff',
          'base-100': '#ffffff',
          'base-200': '#F3F4F6',
          'base-300': '#E5E7EB',
          'base-content': '#1F2937',
          'info': '#3ABFF8',
          'success': '#36D399',
          'warning': '#FBBD23',
          'error': '#F87272',
        },
      },
{
      dark: {
        'primary': '#60A5FA',
        'primary-focus': '#3B82F6',
        'primary-content': '#000000',
        'secondary': '#FBBF24',
        'secondary-focus': '#F59E0B',
        'secondary-content': '#000000',
        'accent': '#34D399',
        'accent-focus': '#10B981',
        'accent-content': '#000000',
        'neutral': '#2A2E37',
        'neutral-focus': '#16181D',
        'neutral-content': '#ffffff',
        'base-100': '#1F2937',
        'base-200': '#111827',
        'base-300': '#0F172A',
        'base-content': '#F9FAFB',
        'info': '#0CA5E9',
        'success': '#2DD4BF',
        'warning': '#F4BF50',
        'error': '#FB7085',
      }
    }
    ],
    darkTheme: 'dark',
    base: true,
    styled: true,
    utils: true,
    rtl: false,
    prefix: '',
    logs: true,
  },
};
