# [vue-ts]


# Description
  vue-ts template.

backend should look like this :-
[
  {
    "id": 101,
    "title": "Midnight Collection",
    "desc": "Dark aesthetics for the modern home.",
    "image": "https://example.com/banner1.jpg",
    "tag": "New",
    "ctaText": "View Range",
    "linkId": "category-dark"
  },
  {
    "id": 102,
    "title": "Summer Sale",
    "desc": "Up to 50% off.",
    "image": "https://example.com/banner2.jpg",
    "tag": "Sale",
    "ctaText": "Shop Now",
    "linkId": "sale-summer"
  }
]


//if backend is present then index.vue code is something like:-
<!-- <template>
  <div :id="rootId">
    
    <div v-if="loading" class="w-full h-[500px] bg-gray-200 animate-pulse flex items-center justify-center">
       <span class="text-gray-400 font-bold tracking-widest">LOADING CONTENT...</span>
    </div>

    <Carousel 
      v-else
      :_p="_p" 
      :$p="$p" 
      :_$p="localData" 
      :_$cb="carouselCallbacks" 
    />

  </div>
</template>

<script lang="ts" setup>
import { computed, reactive, onMounted, ref } from 'vue';
import Carousel from './component/Carousel.vue';
import type { _p_TYP, _$cb_TYP, _$p_TYP } from "./shared/types";

const props = defineProps<{
    _p: _p_TYP,
    $p: _$p_TYP,
    _$p: _$p_TYP,
    _$cb: _$cb_TYP,
}>();

const rootId = computed(() => props._p.f.name('entry-root'));
const loading = ref(true);

// --- Reactive State ---
// We start with an empty array.
const localData = reactive<_$p_TYP>({
    data: {
        curr: {
            id: 'carousel-1',
            type: 'slider',
            data: {
                data: [], // Starts empty
                theme: 'light'
            }
        }
    }
});

// --- API Service Simulation ---
const fetchSlidesFromBackend = async () => {
    try {
        loading.value = true;

        // --- REAL BACKEND CONNECTION ---
        // Uncomment the lines below to use real API:
        // const response = await fetch('https://your-api.com/v1/carousel-slides');
        // const data = await response.json();
        
        // --- MOCK CONNECTION (For testing now) ---
        // Simulating a 1.5 second network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const data = [
             { 
                title: "Backend Connected", 
                desc: "This data was fetched dynamically from the API.", 
                image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070",
                tag: "API v1.0",
                linkId: "backend_test_1"
            },
            { 
                title: "Realtime Updates", 
                desc: "Changes in the database reflect here immediately on refresh.", 
                image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070",
                tag: "Dynamic",
                linkId: "backend_test_2"
            }
        ];
        // -----------------------------

        // Update the reactive state
        // The Carousel component watches this and updates automatically
        localData.data.curr.data.data = data;

    } catch (error) {
        console.error("Failed to load carousel:", error);
        // Optional: Set a fallback error slide here
    } finally {
        loading.value = false;
    }
};

// --- Call API on Mount ---
onMounted(() => {
    fetchSlidesFromBackend();
});

// --- Callbacks ---
const carouselCallbacks: _$cb_TYP = {
    change: (v) => {
        if (props._$cb && props._$cb.change) props._$cb.change(v);
    },
    add: (v) => {
        // Handle clicks (e.g., Navigate to the category page)
        // If using a router: router.push(`/category/${v.$d.data}`)
        console.log("Navigating to ID:", v.$d.data);
    }
};
</script> -->