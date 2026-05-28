<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Button from 'primevue/button';
import 'primeicons/primeicons.css';

const { _p, _pp } = defineProps<{ _p: any; _pp: any }>();

// ── reactive wrapper so Vue tracks .l mutations (push/splice) ──────────────
// _pp.data.curr IS _data.l[0] — same object the carousel reads from
const _reactive_pp = reactive(_pp);
const slides = _reactive_pp.data.curr.data.value.l as any[];

// ── map keys from _data.map (title→"caption", image→"image", etc.) ─────────
// carousel reads slide[map.title] = slide["caption"], slide[map.image] = slide["image"]
const map = _pp.data.curr.data.map; // { title:"caption", image:"image", tag:"tag", ctaText:"ctaText", linkId:"linkId", onClick:"onClick" }

// ── blank slide factory — keys must match map values ───────────────────────
const newSlide = () => ({
    [map.title]:   '',   // "caption"
    desc:          '',   // carousel reads slide[map.desc] but map has no desc — use "desc" directly
    [map.image]:   '',   // "image"
    [map.tag]:     '',   // "tag"
    [map.ctaText]: '',   // "ctaText"
    [map.linkId]:  '',   // "linkId"
    [map.onClick]: '/',  // "onClick"
});

// ── per-slide upload state ─────────────────────────────────────────────────
const uploading = reactive<Record<number, boolean>>({});
const uploadError = reactive<Record<number, string>>({});
const uploadSuccess = reactive<Record<number, boolean>>({});

// ── notify: mutate live array + log ────────────────────────────────────────
const notify = () => {
    const _data = {
        l: [{
            id: _pp.data.curr.id,
            type: _pp.data.curr.type,
            data: {
                map:   JSON.parse(JSON.stringify(_pp.data.curr.data.map)),
                value: { l: JSON.parse(JSON.stringify(slides)) },
                api:   JSON.parse(JSON.stringify(_pp.data.curr.data.api ?? {})),
            }
        }]
    };
    console.log('test_1', _data);
};

const STORAGE_KEY = 'carousel_slides_v1';

// ── save slides to localStorage ─────────────────────────────────────────────
const saveSlides = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
    notify();
};

// ── add slide ───────────────────────────────────────────────────────────────
const addSlide = () => {
    slides.push(newSlide());
    saveSlides();
};

// ── delete slide ────────────────────────────────────────────────────────────
const deleteSlide = (i: number) => {
    slides.splice(i, 1);
    saveSlides();
};

// ── field change ────────────────────────────────────────────────────────────
const onChange = () => saveSlides();

// ── image upload via API ────────────────────────────────────────────────────
const UPLOAD_URL = 'https://fastapi.dryutil.1mn.io/client/api/i/ona/file_store?typ=upload';

const uploadImage = async (i: number, file: File) => {
    // reset state
    uploading[i] = true;
    uploadError[i] = '';
    uploadSuccess[i] = false;

    try {
        // hardcoded token
        const token = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImYwZTNlMDRiLTVkNDAtNDg1ZS05OGU4LWEzOTI3NWU3MzM0OCIsInNlY3VyaXR5Ijp7InBhcnR5IjpbInBhcnR5XzEiLCJwYXJ0eV8yIl19LCJzdWIiOiJmMGUzZTA0Yi01ZDQwLTQ4NWUtOThlOC1hMzkyNzVlNzMzNDgiLCJpYXQiOjE3NjU4MTI4Mjh9.OoClnPtlxI71L-e555nbNSmenmGufxewp78SlmdZCNxeuauXao5RRvqwOKQ77SJFqJXk0ng6GZ7VOgYECdEf-3k1UGX7w1NE_D5A6SP3UkVsSG8orYACFuvTyesbFwkpnEhdu0PBd6n8wuLkgU6nZ1bLDzKVg1zd8fFeJrwmUqk';

        const fd = new FormData();
        fd.append('prompt', 'upload');
        fd.append('file', file);
        fd.append('filename', file.name);
        fd.append('content_type', file.type);
        fd.append('sizes', '400x400');

        const rsp = await fetch(UPLOAD_URL, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: fd,
        });

        const json = await rsp.json();
        console.log('upload response', json);

        if (!rsp.ok) throw new Error(json?.error ?? `HTTP ${rsp.status}`);

        // exact response shape: { data: { uploads: [{ size, url }] } }
        const url: string = json?.data?.uploads?.[0]?.url ?? '';
        if (!url) throw new Error('No URL in response');

        // set API url directly — no base64
        slides[i][map.image] = url;
        uploadSuccess[i] = true;
        saveSlides();

        // clear success badge after 3s
        setTimeout(() => { uploadSuccess[i] = false; }, 3000);

    } catch (err: any) {
        uploadError[i] = err?.message ?? 'Upload failed';
        console.error('Upload error:', err);
    } finally {
        uploading[i] = false;
    }
};

const triggerUpload = (i: number) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) uploadImage(i, file);
    };
    input.click();
};

onMounted(() => {
    // restore saved slides from localStorage
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                slides.splice(0, slides.length, ...parsed);
            }
        }
    } catch (e) { console.warn('Could not restore slides', e); }
    notify();
});
</script>

<template>
  <div class="bg-slate-50 min-h-screen p-6 font-sans">

    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-800">Manage Slides</h1>
        <p class="text-sm text-slate-500 mt-0.5">Changes update the carousel instantly</p>
      </div>
      <div class="flex gap-2">
        <Button
          label="Save All"
          icon="pi pi-save"
          @click="saveSlides"
          class="!bg-green-600 !border-green-600 hover:!bg-green-700 text-white font-semibold px-4 py-2 rounded-lg"
        />
        <Button
          label="Add New Slide"
          icon="pi pi-plus"
          @click="addSlide"
          class="!bg-violet-600 !border-violet-600 hover:!bg-violet-700 text-white font-semibold px-4 py-2 rounded-lg"
        />
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="slides.length === 0" class="text-center py-20 text-slate-400">
      <i class="pi pi-images text-5xl mb-4 block"></i>
      <p class="text-lg font-medium">No slides yet</p>
      <p class="text-sm">Click "Add New Slide" to get started</p>
    </div>

    <!-- Slide cards -->
    <div class="space-y-5">
      <div
        v-for="(slide, i) in slides"
        :key="i"
        class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between px-5 py-3 bg-slate-100 border-b border-slate-200">
          <span class="text-sm font-semibold text-slate-600">Slide {{ i + 1 }}</span>
          <div class="flex items-center gap-1">
            <Button
              label="Save"
              icon="pi pi-save"
              size="small"
              @click="saveSlides"
              class="!bg-green-600 !border-green-600 hover:!bg-green-700 !text-white !text-xs !px-3 !py-1 rounded-lg"
            />
            <Button
              icon="pi pi-trash"
              severity="danger"
              text
              rounded
              @click="deleteSlide(i)"
              class="!text-red-500 hover:!bg-red-50"
            />
          </div>
        </div>

        <!-- Card body -->
        <div class="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">

          <!-- Title -->
          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Title</label>
            <InputText
              v-model="slide[map.title]"
              placeholder="Slide title"
              class="w-full !border-slate-300 !rounded-lg"
              @input="onChange"
            />
          </div>

          <!-- Tag -->
          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Tag</label>
            <InputText
              v-model="slide[map.tag]"
              placeholder="e.g. Fashion, Travel"
              class="w-full !border-slate-300 !rounded-lg"
              @input="onChange"
            />
          </div>

          <!-- Description -->
          <div class="flex flex-col gap-1 md:col-span-2">
            <label class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Description</label>
            <Textarea
              v-model="slide.desc"
              placeholder="Slide description"
              rows="2"
              class="w-full !border-slate-300 !rounded-lg resize-none"
              @input="onChange"
            />
          </div>

          <!-- Image URL -->
          <div class="flex flex-col gap-1 md:col-span-2">
            <label class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Image URL</label>
            <div class="flex gap-2">
              <InputText
                v-model="slide[map.image]"
                placeholder="https://..."
                class="flex-1 !border-slate-300 !rounded-lg"
                @input="onChange"
              />
              <Button
                :label="uploading[i] ? 'Uploading...' : uploadSuccess[i] ? 'Uploaded!' : 'Upload'"
                :icon="uploading[i] ? 'pi pi-spin pi-spinner' : uploadSuccess[i] ? 'pi pi-check' : 'pi pi-upload'"
                :disabled="uploading[i]"
                @click="triggerUpload(i)"
                :class="[
                  'rounded-lg px-3 whitespace-nowrap text-white',
                  uploadSuccess[i]
                    ? '!bg-green-600 !border-green-600'
                    : '!bg-slate-700 !border-slate-700 hover:!bg-slate-800'
                ]"
              />
            </div>
            <!-- error -->
            <p v-if="uploadError[i]" class="text-xs text-red-500 flex items-center gap-1 mt-1">
              <i class="pi pi-exclamation-circle"></i> {{ uploadError[i] }}
            </p>
            <!-- image preview -->
            <div v-if="slide[map.image]" class="mt-2 rounded-lg overflow-hidden h-32 bg-slate-100">
              <img :src="slide[map.image]" class="w-full h-full object-cover" :alt="slide[map.title] || 'preview'" />
            </div>
          </div>

          <!-- CTA Text -->
          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-slate-500 uppercase tracking-wide">CTA Text</label>
            <InputText
              v-model="slide[map.ctaText]"
              placeholder="e.g. Shop Now"
              class="w-full !border-slate-300 !rounded-lg"
              @input="onChange"
            />
          </div>

          <!-- Link ID -->
          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Link ID</label>
            <InputText
              v-model="slide[map.linkId]"
              placeholder="e.g. fashion"
              class="w-full !border-slate-300 !rounded-lg"
              @input="onChange"
            />
          </div>

          <!-- onClick URL -->
          <div class="flex flex-col gap-1 md:col-span-2">
            <label class="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              onClick URL
              <span class="ml-1 text-slate-400 normal-case font-normal">(opens in new tab on click)</span>
            </label>
            <InputText
              v-model="slide[map.onClick]"
              placeholder="/"
              class="w-full !border-slate-300 !rounded-lg"
              @input="onChange"
            />
          </div>

        </div>
      </div>
    </div>

    <!-- Bottom add button (when slides exist) -->
    <div v-if="slides.length > 0" class="mt-6 flex justify-center">
      <Button
        label="Add Another Slide"
        icon="pi pi-plus"
        outlined
        @click="addSlide"
        class="!border-violet-400 !text-violet-600 hover:!bg-violet-50 rounded-lg px-6"
      />
    </div>

  </div>
</template>
