<script lang="ts" setup>
import { reactive, watch, computed, ref } from 'vue';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import InputNumber from 'primevue/inputnumber';
import Dropdown from 'primevue/dropdown';
import InputSwitch from 'primevue/inputswitch';
import Calendar from 'primevue/calendar';
import FileUpload from 'primevue/fileupload';
import Button from 'primevue/button';
import Message from 'primevue/message';
import FloatLabel from 'primevue/floatlabel';
import MultiSelect from 'primevue/multiselect';
import 'primeicons/primeicons.css';

const { _p, _pp } = defineProps<{ _p: any; _pp: any }>();

const data = reactive({
  title: '',
  subtitle: '',
  description: '',
  image: '',
  altText: '',
  tag: '',
  ctaText: '',
  ctaLink: '',
  linkId: '',
  onClick: '',
  badge: '',
  displayOrder: 1,
  openLinkIn: 'same',
  startDate: null,
  endDate: null,
  deviceVisibility: ['all'],
});

const errors = reactive<Record<string, string>>({});
const touched = reactive<Record<string, boolean>>({});
const submitted = reactive({ done: false, loading: false });
const imagePreview = ref<string>('');
const dragActive = ref(false);

const isUrl = (v: string) => /^https?:\/\/.+/.test(v);
const isBase64 = (v: string) => /^data:image\/.+;base64,.+/.test(v);

const validateField = (key: string) => {
  delete errors[key];
  
  if (key === 'title' && !data.title.trim()) errors.title = 'Title is required.';
  if (key === 'title' && data.title.length > 80) errors.title = 'Max 80 characters.';
  
  if (key === 'subtitle' && data.subtitle.length > 120) errors.subtitle = 'Max 120 characters.';
  
  if (key === 'description' && data.description.length > 500) errors.description = 'Max 500 characters.';
  
  if (key === 'image') {
    if (!data.image.trim()) errors.image = 'Image URL or upload is required.';
    else if (!isUrl(data.image) && !isBase64(data.image)) errors.image = 'Must be a valid URL (https://...) or upload an image';
  }
  
  if (key === 'altText' && data.altText.length > 150) errors.altText = 'Max 150 characters.';
  
  if (key === 'tag' && data.tag.length > 30) errors.tag = 'Max 30 characters.';
  
  if (key === 'ctaText' && data.ctaText.length > 40) errors.ctaText = 'Max 40 characters.';
  
  if (key === 'ctaLink' && data.ctaLink && !isUrl(data.ctaLink)) errors.ctaLink = 'Must be a valid URL.';
  
  if (key === 'onClick' && data.onClick && !isUrl(data.onClick)) errors.onClick = 'Must be a valid URL.';
  
  if (key === 'badge' && data.badge.length > 25) errors.badge = 'Max 25 characters.';
  
  if (key === 'startDate' && key === 'endDate' && data.startDate && data.endDate) {
    if (new Date(data.startDate) > new Date(data.endDate)) {
      errors.endDate = 'End date must be after start date.';
    }
  }
};

const onBlur = (key: string) => { touched[key] = true; validateField(key); };

watch(data, () => { Object.keys(touched).forEach(validateField); });

watch(() => data.image, (newUrl) => {
  if (newUrl && (isUrl(newUrl) || isBase64(newUrl))) {
    imagePreview.value = newUrl;
  }
});

const validate = () => {
  Object.keys(data).forEach(k => { touched[k] = true; validateField(k); });
  return Object.keys(errors).length === 0;
};

const onSubmit = async () => {
  if (!validate()) {
    console.warn('❌ Form validation failed. Please fix the errors.');
    return;
  }
  submitted.loading = true;
  submitted.done = false;
  
  const slideData = {
    caption: data.title,
    desc: data.description || data.subtitle,
    image: data.image,
    tag: data.tag || data.badge,
    ctaText: data.ctaText,
    linkId: data.linkId,
    onClick: data.onClick || data.ctaLink,
  };
  
  console.log('📊 Slide Data to be saved:', slideData);
  
  try {
    if (_pp?.data?.curr?.data?.value?.l) {
      _pp.data.curr.data.value.l.push(slideData);
      _pp.data.curr.data.value.l = [..._pp.data.curr.data.value.l];
      
      localStorage.setItem('carousel-slides', JSON.stringify(_pp.data.curr.data.value.l));
      
      console.log('✅ Slide added to carousel!');
      console.log('📊 Total slides:', _pp.data.curr.data.value.l.length);
    } else {
      console.warn('⚠️ Carousel data reference not found');
      console.log('_pp:', _pp);
    }
  } catch (err) {
    console.error('❌ Error adding slide to carousel:', err);
  }
  
  await new Promise(r => setTimeout(r, 800));
  submitted.loading = false;
  submitted.done = true;
  
  console.log('\n🎉 Carousel Slide Saved Successfully!\n');
  
  Object.assign(data, {
    title: '', subtitle: '', description: '', image: '', altText: '', tag: '',
    ctaText: '', ctaLink: '', linkId: '', onClick: '', badge: '',
    displayOrder: 1, openLinkIn: 'same', startDate: null, endDate: null, deviceVisibility: ['all'],
  });
  Object.keys(errors).forEach(k => delete errors[k]);
  Object.keys(touched).forEach(k => delete touched[k]);
  imagePreview.value = '';
  clearDraft();
  
  setTimeout(() => {
    submitted.done = false;
  }, 3000);
};

const onCancel = () => {
  if (showResetConfirm.value) {
    Object.assign(data, {
      title: '', subtitle: '', description: '', image: '', altText: '', tag: '',
      ctaText: '', ctaLink: '', linkId: '', onClick: '', badge: '',
      displayOrder: 1, openLinkIn: 'same', startDate: null, endDate: null, deviceVisibility: ['all'],
    });
    Object.keys(errors).forEach(k => delete errors[k]);
    Object.keys(touched).forEach(k => delete touched[k]);
    submitted.done = false;
    imagePreview.value = '';
    showResetConfirm.value = false;
    clearDraft();
  } else {
    showResetConfirm.value = true;
    setTimeout(() => { showResetConfirm.value = false; }, 3000);
  }
};

const onDragOver = (e: DragEvent) => { e.preventDefault(); dragActive.value = true; };
const onDragLeave = () => { dragActive.value = false; };
const onDrop = (e: DragEvent) => {
  e.preventDefault();
  dragActive.value = false;
  const files = e.dataTransfer?.files;
  if (files?.[0]) handleFileUpload(files[0]);
};

const handleFileUpload = (file: File) => {
  if (!file.type.startsWith('image/')) {
    alert('Please upload an image file');
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    imagePreview.value = e.target?.result as string;
    data.image = e.target?.result as string;
    touched.image = true;
    validateField('image');
  };
  reader.readAsDataURL(file);
};

const triggerFileUpload = () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) handleFileUpload(file);
  };
  input.click();
};

const showJsonPreview = ref(false);
const jsonOutput = computed(() => JSON.stringify(data, null, 2));
const showResetConfirm = ref(false);
const copySuccess = ref(false);

const copyJsonToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(jsonOutput.value);
    copySuccess.value = true;
    setTimeout(() => { copySuccess.value = false; }, 2000);
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};

const downloadJson = () => {
  const blob = new Blob([jsonOutput.value], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `carousel-slide-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

const validationSummary = computed(() => {
  const errorCount = Object.keys(errors).length;
  const errorFields = Object.keys(errors).map(key => {
    const field = key.charAt(0).toUpperCase() + key.slice(1);
    return `${field}: ${errors[key]}`;
  });
  return { errorCount, errorFields };
});

// Auto-save to localStorage
watch(data, () => {
  localStorage.setItem('carousel-form-draft', JSON.stringify(data));
}, { deep: true });

// Load draft on mount
const loadDraft = () => {
  const draft = localStorage.getItem('carousel-form-draft');
  if (draft) {
    try {
      const parsed = JSON.parse(draft);
      Object.assign(data, parsed);
      if (data.image && (isUrl(data.image) || isBase64(data.image))) {
        imagePreview.value = data.image;
      }
    } catch (e) {
      console.error('Failed to load draft:', e);
    }
  }
};

// Clear draft after successful save
const clearDraft = () => {
  localStorage.removeItem('carousel-form-draft');
};

// Keyboard shortcuts
const handleKeyboard = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    onSubmit();
  }
  if (e.key === 'Escape') {
    showJsonPreview.value = false;
    showResetConfirm.value = false;
  }
};

// Form completion progress
const formProgress = computed(() => {
  const requiredFields = ['title', 'image'];
  const optionalFields = ['subtitle', 'description', 'badge', 'altText', 'ctaText', 'ctaLink', 'linkId', 'onClick'];
  
  let filled = 0;
  let total = requiredFields.length + optionalFields.length;
  
  requiredFields.forEach(field => {
    if (data[field as keyof typeof data] && String(data[field as keyof typeof data]).trim()) filled++;
  });
  
  optionalFields.forEach(field => {
    if (data[field as keyof typeof data] && String(data[field as keyof typeof data]).trim()) filled++;
  });
  
  return Math.round((filled / total) * 100);
});

// Mount lifecycle
import { onMounted, onUnmounted } from 'vue';

onMounted(() => {
  loadDraft();
  
  try {
    const savedSlides = localStorage.getItem('carousel-slides');
    if (savedSlides && _pp?.data?.curr?.data?.value?.l) {
      const slides = JSON.parse(savedSlides);
      _pp.data.curr.data.value.l = slides;
      console.log('✅ Loaded', slides.length, 'slides from localStorage');
    }
  } catch (err) {
    console.error('Failed to load carousel slides:', err);
  }
  
  window.addEventListener('keydown', handleKeyboard);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyboard);
});

const linkOptions = [
  { label: 'Same Tab', value: 'same' },
  { label: 'New Tab', value: 'new' },
];

const deviceOptions = [
  { label: 'Desktop', value: 'desktop' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'All Devices', value: 'all' },
];
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100 p-4 sm:p-8">
    <div class="max-w-6xl mx-auto">
      
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center gap-4 mb-2">
          <div class="w-14 h-14 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30">
            <i class="pi pi-images text-white text-xl"></i>
          </div>
          <div class="flex-1">
            <h1 class="text-3xl font-bold text-slate-900">Carousel Slide Manager</h1>
            <p class="text-slate-600 text-sm">Create and manage carousel slides with advanced options</p>
          </div>
          <div class="hidden sm:block">
            <div class="text-right">
              <div class="text-xs text-slate-500 mb-1">Form Completion</div>
              <div class="flex items-center gap-2">
                <div class="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-violet-600 to-purple-600 transition-all duration-500"
                    :style="{ width: formProgress + '%' }"
                  ></div>
                </div>
                <span class="text-sm font-semibold text-violet-600">{{ formProgress }}%</span>
              </div>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-4 text-xs text-slate-500 mt-2">
          <span class="flex items-center gap-1">
            <i class="pi pi-info-circle"></i>
            Press <kbd class="px-1.5 py-0.5 bg-slate-200 rounded text-slate-700 font-mono">Ctrl+S</kbd> to save
          </span>
          <span class="flex items-center gap-1">
            <i class="pi pi-save"></i>
            Auto-saved to browser
          </span>
        </div>
      </div>

      <!-- Success Message -->
      <Message v-if="submitted.done" severity="success" :closable="false" class="mb-6 shadow-lg">
        <template #default>
          <div class="flex items-center gap-2">
            <i class="pi pi-check-circle"></i>
            <span>Carousel slide saved successfully!</span>
          </div>
        </template>
      </Message>

      <!-- Validation Error Summary -->
      <Message v-if="validationSummary.errorCount > 0 && Object.keys(touched).length > 0" severity="error" :closable="false" class="mb-6 shadow-lg">
        <template #default>
          <div>
            <div class="flex items-center gap-2 font-semibold mb-2">
              <i class="pi pi-exclamation-triangle"></i>
              <span>{{ validationSummary.errorCount }} Validation Error{{ validationSummary.errorCount > 1 ? 's' : '' }}</span>
            </div>
            <ul class="list-disc list-inside text-sm space-y-1">
              <li v-for="error in validationSummary.errorFields" :key="error">{{ error }}</li>
            </ul>
          </div>
        </template>
      </Message>

      <!-- Main Form Card -->
      <div class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        
        <form @submit.prevent="onSubmit" class="p-6 sm:p-8">
          
          
          <!-- Content Section -->
          <div class="mb-8">
            <div class="flex items-center gap-2 mb-6">
              <div class="w-1 h-6 bg-gradient-to-b from-violet-600 to-purple-600 rounded-full"></div>
              <h2 class="text-xl font-bold text-slate-900">Content</h2>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Title -->
              <div class="md:col-span-2">
                <FloatLabel>
                  <InputText
                    id="title"
                    v-model="data.title"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.title }"
                    @blur="onBlur('title')"
                  />
                  <label for="title" class="flex items-center gap-2">
                    <i class="pi pi-heading text-violet-600"></i>
                    Title <span class="text-red-500">*</span>
                  </label>
                </FloatLabel>
                <div class="flex justify-between items-center mt-2">
                  <small v-if="errors.title" class="text-red-500 flex items-center gap-1">
                    <i class="pi pi-exclamation-circle text-xs"></i> {{ errors.title }}
                  </small>
                  <small v-else class="text-slate-400 text-xs">
                    <i class="pi pi-info-circle"></i> Main heading for the carousel slide
                  </small>
                  <small class="text-slate-500 ml-auto">{{ data.title.length }}/80</small>
                </div>
              </div>

              <!-- Subtitle -->
              <div>
                <FloatLabel>
                  <InputText
                    id="subtitle"
                    v-model="data.subtitle"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.subtitle }"
                    @blur="onBlur('subtitle')"
                  />
                  <label for="subtitle" class="flex items-center gap-2">
                    <i class="pi pi-align-left text-violet-600"></i>
                    Subtitle
                  </label>
                </FloatLabel>
                <div class="flex justify-between items-center mt-2">
                  <small v-if="errors.subtitle" class="text-red-500">{{ errors.subtitle }}</small>
                  <small class="text-slate-500 ml-auto">{{ data.subtitle.length }}/120</small>
                </div>
              </div>

              <!-- Badge / Label -->
              <div>
                <FloatLabel>
                  <InputText
                    id="badge"
                    v-model="data.badge"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.badge }"
                    @blur="onBlur('badge')"
                  />
                  <label for="badge" class="flex items-center gap-2">
                    <i class="pi pi-tag text-violet-600"></i>
                    Badge / Label
                  </label>
                </FloatLabel>
                <div class="flex justify-between items-center mt-2">
                  <small v-if="errors.badge" class="text-red-500">{{ errors.badge }}</small>
                  <small class="text-slate-500 ml-auto">{{ data.badge.length }}/25</small>
                </div>
              </div>

              <!-- Description -->
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <i class="pi pi-file-edit text-violet-600"></i>
                  Description
                </label>
                <Textarea
                  v-model="data.description"
                  rows="4"
                  class="w-full"
                  :class="{ 'ng-invalid ng-dirty': errors.description }"
                  placeholder="Enter slide description..."
                  @blur="onBlur('description')"
                />
                <div class="flex justify-between items-center mt-2">
                  <small v-if="errors.description" class="text-red-500">{{ errors.description }}</small>
                  <small class="text-slate-500 ml-auto">{{ data.description.length }}/500</small>
                </div>
              </div>
            </div>
          </div>

          <!-- Media Section -->
          <div class="mb-8">
            <div class="flex items-center gap-2 mb-6">
              <div class="w-1 h-6 bg-gradient-to-b from-violet-600 to-purple-600 rounded-full"></div>
              <h2 class="text-xl font-bold text-slate-900">Media</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Image URL -->
              <div class="md:col-span-2">
                <FloatLabel>
                  <InputText
                    id="image"
                    v-model="data.image"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.image }"
                    @blur="onBlur('image')"
                  />
                  <label for="image" class="flex items-center gap-2">
                    <i class="pi pi-image text-violet-600"></i>
                    Image URL <span class="text-red-500">*</span>
                  </label>
                </FloatLabel>
                <small v-if="errors.image" class="text-red-500 flex items-center gap-1 mt-2">
                  <i class="pi pi-exclamation-circle text-xs"></i> {{ errors.image }}
                </small>
                <small v-else class="text-slate-400 text-xs mt-2 flex items-center gap-1">
                  <i class="pi pi-info-circle"></i> Enter HTTPS URL or upload image below (one is required)
                </small>
              </div>

              <!-- Drag & Drop Upload -->
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <i class="pi pi-upload text-violet-600"></i>
                  Or Upload Image
                </label>
                <div
                  @dragover="onDragOver"
                  @dragleave="onDragLeave"
                  @drop="onDrop"
                  @click="triggerFileUpload"
                  :class="['border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer',
                    dragActive ? 'border-violet-500 bg-violet-50' : 'border-slate-300 hover:border-violet-400 bg-slate-50'
                  ]"
                >
                  <i class="pi pi-cloud-upload text-3xl text-violet-600 mb-2 block"></i>
                  <p class="text-slate-700 font-medium">Drag and drop your image here</p>
                  <p class="text-slate-500 text-sm">or click to browse</p>
                  <p class="text-slate-400 text-xs mt-1">Supports: JPG, PNG, GIF, WebP</p>
                </div>
              </div>

              <!-- Image Preview -->
              <div v-if="imagePreview" class="md:col-span-2">
                <label class="block text-sm font-semibold text-slate-700 mb-2">Preview</label>
                <div class="relative rounded-xl overflow-hidden shadow-lg h-64 bg-slate-100">
                  <img :src="imagePreview" alt="Preview" class="w-full h-full object-cover" />
                </div>
              </div>

              <!-- Alt Text -->
              <div class="md:col-span-2">
                <FloatLabel>
                  <InputText
                    id="altText"
                    v-model="data.altText"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.altText }"
                    @blur="onBlur('altText')"
                  />
                  <label for="altText" class="flex items-center gap-2">
                    <i class="pi pi-info-circle text-violet-600"></i>
                    Alt Text (for accessibility)
                  </label>
                </FloatLabel>
                <div class="flex justify-between items-center mt-2">
                  <small v-if="errors.altText" class="text-red-500">{{ errors.altText }}</small>
                  <small class="text-slate-500 ml-auto">{{ data.altText.length }}/150</small>
                </div>
              </div>
            </div>
          </div>

          <!-- CTA Section -->
          <div class="mb-8">
            <div class="flex items-center gap-2 mb-6">
              <div class="w-1 h-6 bg-gradient-to-b from-violet-600 to-purple-600 rounded-full"></div>
              <h2 class="text-xl font-bold text-slate-900">Call-to-Action</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- CTA Text -->
              <div>
                <FloatLabel>
                  <InputText
                    id="ctaText"
                    v-model="data.ctaText"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.ctaText }"
                    @blur="onBlur('ctaText')"
                  />
                  <label for="ctaText" class="flex items-center gap-2">
                    <i class="pi pi-megaphone text-violet-600"></i>
                    Button Text
                  </label>
                </FloatLabel>
                <div class="flex justify-between items-center mt-2">
                  <small v-if="errors.ctaText" class="text-red-500">{{ errors.ctaText }}</small>
                  <small class="text-slate-500 ml-auto">{{ data.ctaText.length }}/40</small>
                </div>
              </div>

              <!-- CTA Link -->
              <div>
                <FloatLabel>
                  <InputText
                    id="ctaLink"
                    v-model="data.ctaLink"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.ctaLink }"
                    @blur="onBlur('ctaLink')"
                  />
                  <label for="ctaLink" class="flex items-center gap-2">
                    <i class="pi pi-link text-violet-600"></i>
                    Button Link
                  </label>
                </FloatLabel>
                <small v-if="errors.ctaLink" class="text-red-500 block mt-2">{{ errors.ctaLink }}</small>
              </div>

              <!-- Open Link In -->
              <div>
                <FloatLabel>
                  <Dropdown
                    id="openLinkIn"
                    v-model="data.openLinkIn"
                    :options="linkOptions"
                    option-label="label"
                    option-value="value"
                    class="w-full"
                  />
                  <label for="openLinkIn" class="flex items-center gap-2">
                    <i class="pi pi-external-link text-violet-600"></i>
                    Open Link In
                  </label>
                </FloatLabel>
              </div>

              <!-- Link ID -->
              <div>
                <FloatLabel>
                  <InputText
                    id="linkId"
                    v-model="data.linkId"
                    class="w-full"
                    @blur="onBlur('linkId')"
                  />
                  <label for="linkId" class="flex items-center gap-2">
                    <i class="pi pi-key text-violet-600"></i>
                    Link ID
                  </label>
                </FloatLabel>
              </div>

              <!-- On Click URL -->
              <div>
                <FloatLabel>
                  <InputText
                    id="onClick"
                    v-model="data.onClick"
                    class="w-full"
                    :class="{ 'ng-invalid ng-dirty': errors.onClick }"
                    @blur="onBlur('onClick')"
                  />
                  <label for="onClick" class="flex items-center gap-2">
                    <i class="pi pi-arrow-right text-violet-600"></i>
                    On Click URL
                  </label>
                </FloatLabel>
                <small v-if="errors.onClick" class="text-red-500 block mt-2">{{ errors.onClick }}</small>
              </div>
            </div>
          </div>

          <!-- Display Settings Section -->
          <div class="mb-8">
            <div class="flex items-center gap-2 mb-6">
              <div class="w-1 h-6 bg-gradient-to-b from-violet-600 to-purple-600 rounded-full"></div>
              <h2 class="text-xl font-bold text-slate-900">Display Settings</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Display Order -->
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <i class="pi pi-sort-numeric-up text-violet-600"></i>
                  Display Order
                </label>
                <InputNumber
                  v-model="data.displayOrder"
                  :min="1"
                  :max="100"
                  class="w-full"
                />
              </div>

              <!-- Device Visibility -->
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <i class="pi pi-mobile text-violet-600"></i>
                  Device Visibility
                </label>
                <MultiSelect
                  v-model="data.deviceVisibility"
                  :options="deviceOptions"
                  option-label="label"
                  option-value="value"
                  placeholder="Select devices..."
                  class="w-full"
                />
              </div>

              <!-- Start Date -->
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <i class="pi pi-calendar-plus text-violet-600"></i>
                  Start Date
                </label>
                <Calendar
                  v-model="data.startDate"
                  date-format="dd/mm/yy"
                  :show-icon="true"
                  class="w-full"
                  @blur="onBlur('startDate')"
                />
              </div>

              <!-- End Date -->
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                  <i class="pi pi-calendar-minus text-violet-600"></i>
                  End Date
                </label>
                <Calendar
                  v-model="data.endDate"
                  date-format="dd/mm/yy"
                  :show-icon="true"
                  class="w-full"
                  @blur="onBlur('endDate')"
                />
                <small v-if="errors.endDate" class="text-red-500 block mt-2">{{ errors.endDate }}</small>
              </div>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex flex-col sm:flex-row gap-3 justify-between pt-6 border-t border-slate-200">
            <Button
              type="button"
              label="View JSON"
              icon="pi pi-code"
              severity="info"
              outlined
              @click="showJsonPreview = !showJsonPreview"
              class="w-full sm:w-auto"
            />
            <div class="flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                :label="showResetConfirm ? 'Click Again to Confirm' : 'Cancel'"
                :icon="showResetConfirm ? 'pi pi-exclamation-triangle' : 'pi pi-times'"
                :severity="showResetConfirm ? 'danger' : 'secondary'"
                outlined
                @click="onCancel"
                :disabled="submitted.loading"
                class="w-full sm:w-auto"
              />
              <Button
                type="submit"
                :label="submitted.loading ? 'Saving...' : submitted.done ? 'Saved!' : 'Save Slide'"
                :icon="submitted.loading ? 'pi pi-spin pi-spinner' : submitted.done ? 'pi pi-check' : 'pi pi-save'"
                :loading="submitted.loading"
                :severity="submitted.done ? 'success' : undefined"
                class="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
                :class="{ '!bg-green-600 hover:!bg-green-700': submitted.done }"
              />
            </div>
          </div>

          <!-- JSON Preview Panel -->
          <div v-if="showJsonPreview" class="mt-6 p-4 bg-slate-900 rounded-xl">
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-white font-semibold flex items-center gap-2">
                <i class="pi pi-code"></i>
                JSON Output
              </h3>
              <div class="flex items-center gap-2">
                <button 
                  @click="copyJsonToClipboard" 
                  class="px-3 py-1 bg-violet-600 hover:bg-violet-700 text-white rounded text-sm flex items-center gap-2 transition-colors"
                >
                  <i :class="copySuccess ? 'pi pi-check' : 'pi pi-copy'"></i>
                  {{ copySuccess ? 'Copied!' : 'Copy' }}
                </button>
                <button 
                  @click="downloadJson" 
                  class="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm flex items-center gap-2 transition-colors"
                >
                  <i class="pi pi-download"></i>
                  Download
                </button>
                <button @click="showJsonPreview = false" class="text-slate-400 hover:text-white">
                  <i class="pi pi-times"></i>
                </button>
              </div>
            </div>
            <pre class="text-green-400 text-sm overflow-x-auto">{{ jsonOutput }}</pre>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(.p-inputtext),
:deep(.p-inputtextarea),
:deep(.p-inputnumber-input),
:deep(.p-dropdown),
:deep(.p-multiselect),
:deep(.p-calendar .p-inputtext) {
  border-radius: 0.5rem;
  border: 1px solid rgb(203, 213, 225);
  background-color: rgb(255, 255, 255) !important;
  color: rgb(17, 24, 39) !important;
}

:deep(.p-inputtext::placeholder),
:deep(.p-inputtextarea::placeholder) {
  color: rgb(156, 163, 175) !important;
}

:deep(.p-inputtext:focus),
:deep(.p-inputtextarea:focus),
:deep(.p-inputnumber-input:focus),
:deep(.p-dropdown:focus),
:deep(.p-multiselect:focus),
:deep(.p-calendar .p-inputtext:focus) {
  border-color: rgb(124, 58, 237);
  outline: none;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
  background-color: rgb(255, 255, 255) !important;
}

:deep(.p-inputswitch.p-inputswitch-checked) {
  background-color: rgb(124, 58, 237);
}

:deep(.p-button) {
  border-radius: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

:deep(.p-button-secondary) {
  border-color: rgb(203, 213, 225);
  color: rgb(55, 65, 81);
  background-color: rgb(255, 255, 255) !important;
}

:deep(.p-button-secondary:hover) {
  background-color: rgb(249, 250, 251) !important;
}

:deep(.p-floatlabel > label) {
  color: rgb(55, 65, 81);
  font-weight: 600;
}

:deep(.p-message) {
  border-radius: 0.5rem;
  border: none;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

:deep(.p-message-success) {
  background-color: rgb(240, 253, 244);
  color: rgb(22, 163, 74);
}

:deep(.p-message-error) {
  background-color: rgb(254, 242, 242);
  color: rgb(220, 38, 38);
}

:deep(.p-dropdown-panel) {
  background-color: rgb(255, 255, 255) !important;
}

:deep(.p-dropdown-item) {
  color: rgb(17, 24, 39) !important;
}

:deep(.p-dropdown-item:hover) {
  background-color: rgb(243, 244, 246) !important;
}

:deep(.p-multiselect-panel) {
  background-color: rgb(255, 255, 255) !important;
}

:deep(.p-multiselect-item) {
  color: rgb(17, 24, 39) !important;
}

:deep(.p-multiselect-item:hover) {
  background-color: rgb(243, 244, 246) !important;
}

:deep(.p-calendar .p-datepicker) {
  background-color: rgb(255, 255, 255) !important;
}

:deep(.p-calendar .p-datepicker-header) {
  background-color: rgb(249, 250, 251) !important;
  color: rgb(17, 24, 39) !important;
}

:deep(.p-calendar .p-datepicker-day) {
  color: rgb(17, 24, 39) !important;
}

:deep(.p-calendar .p-datepicker-day:hover) {
  background-color: rgb(243, 244, 246) !important;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-in {
  animation: slideIn 0.3s ease-out;
}
</style>
