<template>
  <div :id="rootId">
    <Carousel v-if="_ready"
      :_p="_p" 
      :_$p="_$p" 
      :_$cb="carouselCallbacks" 
    />
  </div>
</template>

<script lang="ts" setup>
import { computed, reactive, ref } from 'vue'
import Carousel from './src/components/carousel.vue';
//import type { _p_TYP, _$cb_TYP, _$p_TYP } from "./src/shared/types";
import type { _p_TYP, _$cb_TYP, _$p_TYP } from "../shared/types";
import { createTemplate } from 'bind-str';

const props = defineProps<{
    _p: _p_TYP,
    _$p: _$p_TYP,
    _$cb?: _$cb_TYP,
}>();
// Wrap the live data value in reactive() so Vue tracks mutations to .l array
const _$p = reactive(props._$p) as _$p_TYP;

//console.log(_$p);


const rootId = computed(() => props._p.f.name('entry-root'));

// --- Prepare Data for Carousel ---
// We create a local reactive object that matches _$p structure
// but contains the SLIDES data in the 'data' field.
const _ready = ref(false);


//set..
(async()=>{
try {
if (!_$p.data.curr.data.api[`url`]) { throw new Error("api not set"); }
let _headers = {};
let _body = null;
try {
const _t = createTemplate(JSON.stringify(_$p.data.curr.data.api[`headers`]),{open:"<",close:">"});
const _j = _t({
    localStorage:{
        token:localStorage.getItem(`token`) || ``
    }
});
_headers = JSON.parse(_j);
} catch (err) {}
let _o:any = {
    method:_$p.data.curr.data.api[`method`],
    headers:_headers,
};
try {
_body = JSON.stringify(_$p.data.curr.data.api[`body`]);
if (_body) {
_o[`body`] = _body;
}
} catch (err) {}
console.log(_o);
const _r = await fetch(_$p.data.curr.data.api[`url`],_o);
const json = await _r.json();
const _d = eval(`${_$p.data.curr.data.api[`rsp_path`]}`);
console.log(_d);

//update..
_$p.data.curr.data.value.l = _d;
_ready.value = true;
} catch (err) {}
try {
if (_$p.data.curr.data.value.l.length>0) {
_ready.value = true;
}
} catch (err) {}
})();


 

// --- Handle Callbacks ---
const carouselCallbacks: _$cb_TYP = {
    change: ((v: any) => {
        // Handle theme changes or state updates from carousel
        if (props._$cb && props._$cb.change) props._$cb.change(v);
    }),
    add: ((v: any) => {
        // Handle "Shop Now" clicks
        console.log("Parent received click action for ID:", v.$d.data);
        // You could trigger a scroll to the product grid here if it was on the same page
        if (props._$cb && props._$cb.add) props._$cb.add(v);
    })      
     
};
</script>