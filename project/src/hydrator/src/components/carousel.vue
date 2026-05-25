<template>
  <div 
  :id="rootId" 
       :class="`${_p.f.name('carousel-wrapper')} relative w-full h-[380px] sm:h-[450px] md:h-[500px] lg:h-[600px] overflow-hidden group select-none font-sans bg-gray-100`"
       @mouseenter="stopAutoPlay"
       @mouseleave="startAutoPlay"
       @touchstart="handleTouchStart"
       @touchend="handleTouchEnd">

    <div :class="`${_p.f.name('slider-track')} flex h-full transition-transform duration-500 ease-out`"
         :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
      
      <div v-for="(slide, index) in dynamicSlides as any[]" :key="index" 
           class="w-full h-full shrink-0 relative bg-gray-200"
           @click="onClick(slide)"
           >
        
        <img :src="slide[_$p.data.curr.data[`map`].image]" 
             :alt="slide[_$p.data.curr.data[`map`].title]" 
             class="w-full h-full object-cover" 
             loading="lazy" />
             
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:bg-gradient-to-r md:from-black/70 md:via-black/20 md:to-transparent"></div>

        <div class="absolute inset-0 flex flex-col justify-end md:justify-center px-6 pb-12 md:pb-0 md:px-16 max-w-7xl mx-auto w-full">
           <div class="max-w-xl md:mb-8 transition-opacity duration-300"
                :class="currentIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'">
               
               <span v-if="slide[_$p.data.curr.data[`map`].tag]" class="inline-block px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider text-black bg-white rounded-sm shadow-sm">
                   {{ slide[_$p.data.curr.data[`map`].tag] }}
               </span>

               <h2 class="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white leading-tight mb-3 drop-shadow-md">
                   {{ slide[_$p.data.curr.data[`map`].title] }}
               </h2>

               <p class="text-sm sm:text-base md:text-lg text-gray-100 mb-6 font-medium leading-relaxed drop-shadow max-w-md line-clamp-2 md:line-clamp-3">
                   {{ slide[_$p.data.curr.data[`map`].desc] }}
               </p>
               
               <button v-if="slide[_$p.data.curr.data[`map`].ctaText]"
               @click="handleAction(slide)"
                       :class="`${_p.f.name('cta-btn')} inline-flex items-center justify-center px-8 py-3 text-sm md:text-base font-bold text-black bg-white hover:bg-gray-100 transition-colors duration-200 rounded-md shadow-lg transform active:scale-95`">
                 {{ slide[_$p.data.curr.data[`map`].ctaText] }}
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4 ml-2">
                   <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                 </svg>
               </button>

           </div>
        </div>
      </div>
    </div>

    <button @click="prevSlide"
            class="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 rounded-full bg-white/30 hover:bg-white text-white hover:text-black backdrop-blur-sm transition-all duration-200 shadow-lg border border-white/20 hidden group-hover:flex">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5 md:w-6 md:h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
    </button>

    <button @click="nextSlide"
            class="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 rounded-full bg-white/30 hover:bg-white text-white hover:text-black backdrop-blur-sm transition-all duration-200 shadow-lg border border-white/20 hidden group-hover:flex">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5 md:w-6 md:h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
    </button>

    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
      <button v-for="(_, index) in dynamicSlides" 
              :key="index"
              @click="goToSlide(index)"
              class="relative transition-all duration-300 p-1">
         <div :class="[
           'h-2 w-2 rounded-full transition-all duration-300 shadow-sm', 
           currentIndex === index ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'
         ]"></div>
      </button>
    </div>

  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
//import type { _p_TYP, _$cb_TYP, _$p_TYP } from "../shared/types";
import type { _p_TYP, _$cb_TYP, _$p_TYP } from "../../../shared/types";

// --- Types (Unchanged) ---
const props = defineProps<{
    _p: _p_TYP,
    $p: _$p_TYP,
    _$p: _$p_TYP,
    _$cb: _$cb_TYP,
}>();
const _$p = props._$p;
console.log(props._$p);


// --- State (Unchanged) ---
const currentIndex = ref(0);
const timer = ref<any>(null);
const touchStartX = ref(0);
const touchEndX = ref(0);
const rootId = props._p.f.name('vue-root');


const onClick = (_v:any) => {
    console.log(_v);
    try {
    const _t = _v[_$p.data.curr.data[`map`].onClick];
    if (!_t) { throw new Error("invalid link"); }
    location.href = _t;
    } catch (err) {}
};

// --- Dynamic Data (Unchanged) ---
const dynamicSlides = computed<any[]>(() => {
    //const passedData = props._$p.data.curr.data.data;
    const passedData = props._$p.data.curr.data.value.l;
    if (Array.isArray(passedData) && passedData.length > 0 && _$p.data.curr.data[`map`].image in passedData[0]) {
        //console.log(passedData);
        return passedData as any[];
    }
    return defaultSlides;
});

const defaultSlides: any[] = [
   /* { 
        title: "Summer 2024", 
        desc: "Minimalist essentials designed for the modern wardrobe. Crafted with sustainable materials.", 
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop",
        tag: "New Arrival",
        linkId: "summer"
    },
    { 
        title: "Sonic Fidelity", 
        desc: "Experience sound as the artist intended. Active noise cancellation meets premium comfort.", 
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=2065&auto=format&fit=crop",
        tag: "Tech",
        linkId: "tech"
    }*/
];

 


// --- Navigation Logic (Unchanged) ---
const nextSlide = () => {
    currentIndex.value = (currentIndex.value + 1) % dynamicSlides.value.length;
    resetTimer(); // Reset timer on manual interaction
};

const prevSlide = () => {
    currentIndex.value = currentIndex.value === 0 ? dynamicSlides.value.length - 1 : currentIndex.value - 1;
    resetTimer();
};

const goToSlide = (index: number) => {
    currentIndex.value = index;
    resetTimer();
};

// --- Touch / Swipe Logic (Unchanged) ---
const handleTouchStart = (e: TouchEvent) => {
    touchStartX.value = e.changedTouches[0].screenX;
    stopAutoPlay();
};

const handleTouchEnd = (e: TouchEvent) => {
    touchEndX.value = e.changedTouches[0].screenX;
    handleSwipe();
    startAutoPlay();
};

const handleSwipe = () => {
    const threshold = 50;
    if (touchEndX.value < touchStartX.value - threshold) nextSlide();
    if (touchEndX.value > touchStartX.value + threshold) prevSlide();
};

// --- Auto Play (Unchanged) ---
const startAutoPlay = () => {
    if (timer.value) clearInterval(timer.value);
    timer.value = setInterval(nextSlide, 5000); 
};

const stopAutoPlay = () => {
    if (timer.value) clearInterval(timer.value);
};

const resetTimer = () => {
    stopAutoPlay();
    startAutoPlay();
}

// --- User Interaction (Unchanged) ---
const handleAction = (slide: any) => {
    /*if (props._$cb && props._$cb.add) {
        props._$cb.add({ 
            $d: { data: slide.linkId, theme: 'light' },
            el: document.getElementById(rootId) as HTMLElement 
        });
    }*/
};

// --- Lifecycle (Unchanged) ---
onMounted(() => {
    startAutoPlay();
});

onUnmounted(() => {
    stopAutoPlay();
});
</script>

<style scoped>
/* Commercial Font Stack */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&display=swap');

.font-sans {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
</style>