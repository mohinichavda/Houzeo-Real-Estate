
import { defineComponent, h, onMounted, watch, ref } from 'vue';
import L from 'leaflet';
import { Property } from '../types';

export default defineComponent({
  name: 'MapSection',
  props: {
    properties: { type: Array as () => Property[], required: true }
  },
  setup(props) {
    const mapContainer = ref<HTMLElement | null>(null);
    let map: L.Map | null = null;
    let markersLayer = L.layerGroup();

    onMounted(() => {
      if (mapContainer.value) {
        map = L.map(mapContainer.value).setView([36.1699, -115.1398], 12);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        markersLayer.addTo(map);
        updateMarkers();
      }
    });

    const updateMarkers = () => {
      if (!map) return;
      markersLayer.clearLayers();
      props.properties.forEach(p => {
        L.marker([p.lat, p.lng])
          .bindPopup(`<b>$${p.price.toLocaleString()}</b><br>${p.address}`)
          .addTo(markersLayer);
      });
      if (props.properties.length > 0) {
        const group = L.featureGroup(markersLayer.getLayers() as L.Marker[]);
        map.fitBounds(group.getBounds().pad(0.1));
      }
    };

    watch(() => props.properties, updateMarkers, { deep: true });

    return () => h('div', { ref: mapContainer, class: 'w-full h-full' });
  }
});
