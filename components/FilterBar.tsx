
import { defineComponent, h } from 'vue';

export default defineComponent({
  name: 'FilterBar',
  props: {
    status: String,
    maxPrice: Number
  },
  emits: ['update:status', 'update:maxPrice'],
  setup(props, { emit }) {
    return () => h('div', { class: 'bg-white border-b px-4 md:px-8 py-3 flex items-center space-x-3 overflow-x-auto no-scrollbar scroll-smooth z-40' }, [
      // Search Box with smooth transition
      h('div', { class: 'relative flex-shrink-0 min-w-[200px] group' }, [
        h('input', { 
          type: 'text', 
          placeholder: 'Search location...',
          class: 'w-full pl-4 pr-10 py-2 border rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-100 border-gray-300 group-hover:border-blue-500 transition-all duration-300 ease-in-out'
        })
      ]),
      // Status Dropdown with smooth transition
      h('select', { 
        value: props.status,
        onChange: (e: any) => emit('update:status', e.target.value),
        class: 'bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium text-gray-800 cursor-pointer hover:border-blue-500 transition-all duration-300 ease-in-out focus:outline-none'
      }, [
        h('option', { value: 'All' }, 'Status: All'),
        h('option', { value: 'For Sale' }, 'For Sale'),
        h('option', { value: 'Sold' }, 'Sold')
      ]),
      // Price Dropdown with smooth transition
      h('select', { 
        value: props.maxPrice,
        onChange: (e: any) => emit('update:maxPrice', Number(e.target.value)),
        class: 'bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium text-gray-800 cursor-pointer hover:border-blue-500 transition-all duration-300 ease-in-out focus:outline-none'
      }, [
        h('option', { value: Infinity }, 'Any Price'),
        h('option', { value: 750000 }, 'Under $750k'),
        h('option', { value: 1000000 }, 'Under $1M'),
        h('option', { value: 2000000 }, 'Under $2M'),
        h('option', { value: 5000000 }, 'Under $5M')
      ]),
      // Save Button
      h('button', { class: 'bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium text-gray-800 hover:bg-gray-50 flex-shrink-0 transition-colors duration-200' }, 'Save Search')
    ]);
  }
});
