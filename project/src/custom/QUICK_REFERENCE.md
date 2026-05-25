# Quick Reference Guide - Carousel Form

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## 📍 File Location
```
src/custom/src/form.vue
```

## 🎯 Form Fields at a Glance

### Content Section
```
Title*          (80 chars max)
Subtitle        (120 chars max)
Badge           (25 chars max)
Description     (500 chars max)
```

### Media Section
```
Image URL*      (HTTPS URL required)
Upload Area     (Drag & drop)
Preview         (Live preview)
Alt Text        (150 chars max)
```

### CTA Section
```
Button Text     (40 chars max)
Button Link     (URL)
Open Link In    (Same Tab / New Tab)
Link ID         (Identifier)
On Click URL    (URL)
```

### Display Settings
```
Display Order   (1-100)
Status          (Active / Inactive)
Device Visibility (Desktop / Mobile / All)
Start Date      (Calendar picker)
End Date        (Calendar picker)
```

## 🎨 Key Classes

### Layout
```html
<!-- 2-column grid on desktop, 1 column on mobile -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
```

### Colors
```css
/* Primary gradient */
bg-gradient-to-br from-violet-600 to-purple-600

/* Background */
bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100

/* Card */
bg-white/80 backdrop-blur-xl
```

### Spacing
```css
/* Sections */
mb-8 (32px margin bottom)

/* Fields */
gap-6 (24px gap)

/* Padding */
p-6 sm:p-8 (24px / 32px)
```

### Transitions
```css
transition-all duration-300
```

## 🔧 Common Customizations

### Change Primary Color
Replace all `violet-600` and `purple-600` with your color:
```css
/* From */
from-violet-600 to-purple-600

/* To */
from-blue-600 to-cyan-600
```

### Add New Field
```typescript
// 1. Add to data
data.newField = '';

// 2. Add validation
if (key === 'newField') {
  if (!data.newField.trim()) errors.newField = 'Required.';
}

// 3. Add to template
<FloatLabel>
  <InputText
    id="newField"
    v-model="data.newField"
    @blur="onBlur('newField')"
  />
  <label for="newField">New Field</label>
</FloatLabel>
```

### Change Max Characters
```typescript
// Find the validation rule
if (key === 'title' && data.title.length > 80)

// Change 80 to your limit
if (key === 'title' && data.title.length > 100)
```

### Modify Success Message
```html
<!-- Find this -->
<span>Carousel slide saved successfully!</span>

<!-- Change to -->
<span>Your custom message here!</span>
```

## 🎬 Form Submission

### Current Behavior
- Validates all fields
- Shows loading spinner
- Logs data to console
- Shows success message

### To Add API Integration
```typescript
const onSubmit = async () => {
  if (!validate()) return;
  submitted.loading = true;
  
  try {
    const response = await fetch('/api/slides', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (response.ok) {
      submitted.done = true;
    }
  } catch (error) {
    console.error('Save failed:', error);
  } finally {
    submitted.loading = false;
  }
};
```

## 🖼️ Image Upload

### Current Behavior
- Accepts image URLs
- Drag & drop file upload
- Converts to Data URL
- Shows live preview

### To Add Image Compression
```typescript
const handleFileUpload = (file: File) => {
  // Add compression logic here
  const reader = new FileReader();
  reader.onload = (e) => {
    // Compress image before storing
    imagePreview.value = e.target?.result as string;
    data.image = e.target?.result as string;
  };
  reader.readAsDataURL(file);
};
```

## ✅ Validation

### Add Custom Validation
```typescript
const validateField = (key: string) => {
  delete errors[key];
  
  // Add your custom rule
  if (key === 'customField') {
    if (data.customField.includes('badword')) {
      errors.customField = 'Invalid content.';
    }
  }
};
```

### Async Validation
```typescript
const validateAsync = async (key: string) => {
  if (key === 'image') {
    try {
      const response = await fetch(data.image);
      if (!response.ok) {
        errors.image = 'Image URL not accessible.';
      }
    } catch {
      errors.image = 'Invalid image URL.';
    }
  }
};
```

## 🎨 Styling

### Change Card Style
```css
/* Find this */
.pv-form-card {
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.04), 0 24px 64px rgba(0,0,0,0.08);
}

/* Modify to */
.pv-form-card {
  background: #f9fafb;
  border-radius: 24px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
}
```

### Change Input Style
```css
/* Find this */
.pv-input {
  border-radius: 10px;
  border: 1.5px solid #e5e7eb;
}

/* Modify to */
.pv-input {
  border-radius: 8px;
  border: 1px solid #d1d5db;
}
```

## 🔍 Debugging

### Check Form Data
```typescript
// Add to onSubmit
console.log('Form data:', { ...data });
console.log('Errors:', { ...errors });
console.log('Touched:', { ...touched });
```

### Check Validation
```typescript
// Add to validateField
console.log(`Validating ${key}:`, data[key]);
console.log(`Errors for ${key}:`, errors[key]);
```

### Check Image Preview
```typescript
// Add to watch
watch(() => data.image, (newUrl) => {
  console.log('Image URL changed:', newUrl);
  console.log('Is valid URL:', isUrl(newUrl));
  console.log('Preview:', imagePreview.value);
});
```

## 📊 Form Data Export

### Get Form Data
```typescript
const formData = { ...data };
console.log(formData);
```

### Send to API
```typescript
const saveSlide = async () => {
  const response = await fetch('/api/slides', {
    method: 'POST',
    body: JSON.stringify(data)
  });
  return response.json();
};
```

### Export as JSON
```typescript
const exportJSON = () => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'slide.json';
  a.click();
};
```

## 🎯 Performance Tips

### Optimize Image Preview
```typescript
// Debounce image preview update
const debouncedPreview = debounce((url) => {
  if (isUrl(url)) imagePreview.value = url;
}, 500);

watch(() => data.image, debouncedPreview);
```

### Lazy Load Components
```typescript
// Import only when needed
const FileUpload = defineAsyncComponent(() =>
  import('primevue/fileupload')
);
```

### Memoize Validation
```typescript
const memoizedValidate = computed(() => {
  return Object.keys(errors).length === 0;
});
```

## 🔐 Security

### Sanitize URLs
```typescript
const sanitizeUrl = (url: string) => {
  try {
    new URL(url);
    return url;
  } catch {
    return '';
  }
};
```

### Validate Image URLs
```typescript
const isValidImageUrl = (url: string) => {
  return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
};
```

## 📱 Mobile Testing

### Test on Mobile
```bash
# Get your local IP
ipconfig getifaddr en0  # macOS
hostname -I             # Linux
ipconfig                # Windows

# Access from mobile
http://YOUR_IP:5173
```

### Test Responsive
```bash
# Chrome DevTools
F12 → Toggle device toolbar (Ctrl+Shift+M)
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag dist folder to Netlify
```

## 📚 Resources

- [Vue 3 Docs](https://vuejs.org)
- [PrimeVue Docs](https://primevue.org)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [MDN Web Docs](https://developer.mozilla.org)

## 💡 Tips & Tricks

### Quick Reset
```typescript
// Reset form to initial state
onCancel();
```

### Check Validation Status
```typescript
// Is form valid?
const isValid = Object.keys(errors).length === 0;
```

### Get Touched Fields
```typescript
// Which fields have been touched?
const touchedFields = Object.keys(touched);
```

### Debug Watchers
```typescript
// See what's being watched
watch(data, (newVal) => {
  console.log('Data changed:', newVal);
}, { deep: true });
```

---

**Happy coding! 🎉**
