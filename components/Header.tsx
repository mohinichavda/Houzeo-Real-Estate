
import { defineComponent, h } from 'vue';

export default defineComponent({
  name: 'Header',
  render() {
    return h('header', { class: 'bg-white border-b sticky top-0 z-50 px-4 md:px-8 h-16 flex items-center justify-between' }, [
      // Left section
      h('div', { class: 'flex items-center space-x-6' }, [
        h('button', { class: 'md:hidden p-2 hover:bg-gray-100 rounded-full' }, [
          h('span', { class: 'block w-6 h-0.5 bg-gray-600 mb-1' }),
          h('span', { class: 'block w-6 h-0.5 bg-gray-600 mb-1' }),
          h('span', { class: 'block w-6 h-0.5 bg-gray-600' })
        ]),
        h('nav', { class: 'hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-600' }, [
          h('a', { href: '#', class: 'hover:text-blue-600' }, 'Product'),
          h('a', { href: '#', class: 'hover:text-blue-600' }, 'How Houzeo Works'),
          h('a', { href: '#', class: 'hover:text-blue-600' }, 'Reviews'),
          h('button', { class: 'hover:text-blue-600' }, 'Buy'),
          h('button', { class: 'hover:text-blue-600' }, 'Sell'),
          h('a', { href: '#', class: 'hover:text-blue-600' }, 'Pricing')
        ])
      ]),
      // Logo
      h('div', { class: 'flex-shrink-0' }, [
        h('div', { class: 'flex items-center space-x-1' }, [
          h('span', { class: 'text-2xl font-bold tracking-tight text-blue-600 italic' }, 'Houzeo'),
          h('div', { class: 'w-2 h-2 rounded-full bg-blue-600 mt-1' })
        ])
      ]),
      // Right section
      h('div', { class: 'flex items-center space-x-4' }, [
        h('button', { class: 'text-sm font-semibold text-gray-700 hover:text-blue-600' }, 'Sign In'),
        h('button', { class: 'bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-sm font-bold shadow-md' }, 'Start Free Listing')
      ])
    ]);
  }
});
