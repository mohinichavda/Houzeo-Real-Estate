
import { defineComponent, h, ref, computed } from 'vue';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import PropertyCard from './components/PropertyCard';
import MapSection from './components/MapSection';
import { PROPERTIES } from './constants';
import { Property } from './types';

export default defineComponent({
  name: 'App',
  setup() {
    const properties = ref<Property[]>(PROPERTIES);
    const selectedStatus = ref('All');
    const maxPrice = ref(Infinity);
    const sortBy = ref('New Listing');

    const filteredAndSortedProperties = computed(() => {
      let result = [...properties.value];

      // Filtering
      if (selectedStatus.value !== 'All') {
        result = result.filter(p => p.status === selectedStatus.value);
      }
      if (maxPrice.value !== Infinity) {
        result = result.filter(p => p.price <= maxPrice.value);
      }

      // Sorting
      if (sortBy.value === 'Price: Low to High') {
        result.sort((a, b) => a.price - b.price);
      } else if (sortBy.value === 'Price: High to Low') {
        result.sort((a, b) => b.price - a.price);
      } else {
        // Default: New Listing (by daysOnHouzeo ascending)
        result.sort((a, b) => a.daysOnHouzeo - b.daysOnHouzeo);
      }

      return result;
    });

    return () => h('div', { class: 'flex flex-col min-h-screen bg-white' }, [
      h(Header),
      h(FilterBar, {
        status: selectedStatus.value,
        'onUpdate:status': (val: string) => selectedStatus.value = val,
        maxPrice: maxPrice.value,
        'onUpdate:maxPrice': (val: number) => maxPrice.value = val
      }),
      h('main', { class: 'flex-grow flex flex-col md:flex-row h-[calc(100vh-124px)] overflow-hidden' }, [
        // Map on the Left as per design (Prominent visibility)
        h('div', { class: 'hidden md:block w-1/2 lg:w-3/5 relative h-full bg-gray-100 z-10' }, [
          h(MapSection, { properties: filteredAndSortedProperties.value })
        ]),
        // Listings on the Right (Scrollable)
        h('div', { class: 'w-full md:w-1/2 lg:w-2/5 h-full overflow-y-auto px-4 md:px-8 py-8 no-scrollbar bg-white z-20 shadow-[-10px_0_15px_-3px_rgba(0,0,0,0.05)]' }, [
          h('div', { class: 'flex flex-col sm:flex-row sm:items-end justify-between mb-8 space-y-4 sm:space-y-0' }, [
            h('div', [
              h('h1', { class: 'text-2xl font-black text-gray-900 tracking-tight' }, 'Austin, TX real estate & homes for sale'),
              h('p', { class: 'text-sm text-gray-500 font-bold mt-1' }, `${filteredAndSortedProperties.value.length} results found`)
            ]),
            h('div', { class: 'flex items-center space-x-2' }, [
              h('span', { class: 'text-[11px] text-gray-400 font-black uppercase tracking-widest' }, 'Sort by:'),
              h('select', { 
                value: sortBy.value,
                onChange: (e: any) => sortBy.value = e.target.value,
                class: 'text-sm text-blue-600 font-black bg-transparent focus:outline-none cursor-pointer hover:underline'
              }, [
                h('option', 'New Listing'),
                h('option', 'Price: Low to High'),
                h('option', 'Price: High to Low')
              ])
            ])
          ]),
          // Grid of Cards (1 column for mobile, 1 for laptop, 2 for large screens)
          h('div', { class: 'grid grid-cols-1 lg:grid-cols-2 gap-8' }, 
            filteredAndSortedProperties.value.map(p => h(PropertyCard, { key: p.id, property: p }))
          ),
          // Simple Footer for list bottom
          h('div', { class: 'py-12 border-t border-gray-50 mt-12 text-center text-gray-300 text-[10px] font-bold uppercase tracking-widest' }, 'End of results • Houzeo 2024')
        ])
      ]),
      // Mobile View Map Toggle
      h('div', { class: 'md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50' }, [
         h('button', { class: 'bg-blue-600 text-white px-8 py-3 rounded-full shadow-2xl font-black text-xs tracking-widest uppercase flex items-center space-x-2' }, [
           h('svg', { class: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, [
             h('path', { 'stroke-linecap': "round", 'stroke-linejoin': "round", 'stroke-width': "3", d: "M9 20l-5.447-2.724A2 2 0 013 15.382V6.418a2 2 0 011.106-1.789L9 2m0 18l6-3m-6 3V2m6 15l5.447 2.724A2 2 0 0021 17.818V8.818a2 2 0 00-1.106-1.789L15 4m0 13V4m0 0L9 2" })
           ]),
           h('span', 'View Map')
         ])
      ])
    ]);
  }
});
