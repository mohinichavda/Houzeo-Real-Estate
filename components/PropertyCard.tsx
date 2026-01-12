
import { defineComponent, h, ref } from 'vue';
import { Property } from '../types';

export default defineComponent({
  name: 'PropertyCard',
  props: {
    property: { type: Object as () => Property, required: true }
  },
  setup(props) {
    const currentImageIndex = ref(0);
    const isHovered = ref(false);
    const isSaved = ref(false);

    const nextImage = (e: Event) => {
      e.stopPropagation();
      currentImageIndex.value = (currentImageIndex.value + 1) % props.property.images.length;
    };

    const prevImage = (e: Event) => {
      e.stopPropagation();
      currentImageIndex.value = (currentImageIndex.value - 1 + props.property.images.length) % props.property.images.length;
    };

    return () => h('div', { 
      class: 'bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group relative border border-gray-100 flex flex-col h-full cursor-pointer transform hover:-translate-y-1',
      onMouseenter: () => isHovered.value = true,
      onMouseleave: () => isHovered.value = false
    }, [
      // Image Slider
      h('div', { class: 'relative aspect-[16/10] overflow-hidden bg-gray-200' }, [
        h('img', { 
          src: props.property.images[currentImageIndex.value], 
          class: 'w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
        }),
        // Heart Icon with Pulse effect
        h('button', { 
          onClick: (e) => { e.stopPropagation(); isSaved.value = !isSaved.value; },
          class: 'absolute top-3 right-3 z-10 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition-all'
        }, [
          h('span', { 
            class: `block w-5 h-5 transition-colors duration-300 hover-pulse ${isSaved.value ? 'text-red-500' : 'text-white'}`
          }, h('svg', { fill: isSaved.value ? 'currentColor' : 'none', stroke: 'currentColor', viewBox: "0 0 24 24", class: "w-full h-full" }, [
            h('path', { 'stroke-linecap': "round", 'stroke-linejoin': "round", 'stroke-width': "2", d: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" })
          ]))
        ]),
        // Days on market badge
        h('div', { class: 'absolute top-3 left-3 bg-white/90 px-2 py-1 rounded text-[10px] font-bold text-gray-800' }, `${props.property.daysOnHouzeo} days on Houzeo`),
        
        // Slider Navigation Arrows (Visible on Hover)
        isHovered.value ? h('div', { class: 'absolute inset-0 flex items-center justify-between px-2' }, [
          h('button', { onClick: prevImage, class: 'p-1.5 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors' }, '<'),
          h('button', { onClick: nextImage, class: 'p-1.5 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors' }, '>')
        ]) : null,

        // Pagination Dots
        isHovered.value ? h('div', { class: 'absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5' }, 
          props.property.images.map((_, i) => h('div', { class: `w-1.5 h-1.5 rounded-full transition-all ${i === currentImageIndex.value ? 'bg-white scale-125' : 'bg-white/50'}` }))
        ) : null
      ]),
      // Card Content
      h('div', { class: 'p-5 flex flex-col flex-grow' }, [
        h('div', { class: 'flex items-center space-x-2 mb-2' }, [
          h('div', { class: 'w-2 h-2 rounded-full bg-green-500' }),
          h('span', { class: 'text-[11px] font-black text-gray-500 uppercase tracking-widest' }, props.property.type)
        ]),
        h('h3', { class: 'text-2xl font-black text-gray-900 leading-tight' }, `$${props.property.price.toLocaleString()}`),
        h('div', { class: 'flex items-center space-x-4 text-sm font-bold text-gray-700 my-3' }, [
          h('div', { class: 'flex items-center space-x-1' }, [h('span', props.property.beds), h('span', { class: 'font-normal text-gray-400' }, 'bds')]),
          h('div', { class: 'w-px h-3 bg-gray-200' }),
          h('div', { class: 'flex items-center space-x-1' }, [h('span', props.property.baths), h('span', { class: 'font-normal text-gray-400' }, 'ba')]),
          h('div', { class: 'w-px h-3 bg-gray-200' }),
          h('div', { class: 'flex items-center space-x-1' }, [h('span', props.property.sqft.toLocaleString()), h('span', { class: 'font-normal text-gray-400' }, 'sqft')])
        ]),
        h('p', { class: 'text-xs font-bold text-gray-800 mt-1 leading-relaxed' }, `${props.property.address}, ${props.property.city}, ${props.property.state} ${props.property.zip}`),
        h('div', { class: 'mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] text-gray-400 font-medium' }, [
          h('span', 'Listing provided by Sotheby\'s International'),
          h('span', 'MLS-TN')
        ])
      ])
    ]);
  }
});
