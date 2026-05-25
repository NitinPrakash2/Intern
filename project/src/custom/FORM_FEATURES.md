# Enterprise Carousel Slide Manager Form

## Overview
A modern, premium SaaS-style carousel management form built with Vue 3, PrimeVue, and Tailwind CSS. Production-ready with enterprise-grade features.

## ✨ Key Features

### 1. **Content Section**
- **Title** (required, max 80 chars) - with character counter
- **Subtitle** (optional, max 120 chars) - with character counter
- **Badge/Label** (optional, max 25 chars) - for categorization
- **Description** (optional, max 500 chars) - textarea with character counter

### 2. **Media Section**
- **Image URL** (required) - with URL validation
- **Drag & Drop Upload** - glassmorphic upload area with visual feedback
- **Live Image Preview** - shows preview as soon as valid URL is entered
- **Alt Text** (optional, max 150 chars) - for accessibility

### 3. **Call-to-Action Section**
- **Button Text** (optional, max 40 chars) - CTA button label
- **Button Link** (optional) - URL validation
- **Open Link In** - dropdown (Same Tab / New Tab)
- **Link ID** - identifier for tracking
- **On Click URL** - alternative click handler

### 4. **Display Settings Section**
- **Display Order** - numeric input (1-100) for slide ordering
- **Status Toggle** - Active/Inactive switch with visual indicator
- **Device Visibility** - MultiSelect (Desktop / Mobile / All)
- **Start Date** - calendar picker with icon
- **End Date** - calendar picker with validation

## 🎨 Design Features

### Visual Design
- **Gradient Background**: Subtle gradient from slate to purple
- **Glassmorphism**: White card with backdrop blur and transparency
- **Premium Shadows**: Multi-layer shadows for depth
- **Rounded Corners**: 2xl border radius for modern look
- **Color Palette**: Violet/Purple accents with slate neutrals

### Interactive Elements
- **Smooth Transitions**: All interactions use `transition-all duration-300`
- **Hover Effects**: Buttons and inputs have smooth hover states
- **Focus Rings**: Violet focus rings on all inputs
- **Loading State**: Spinner animation on save button
- **Drag & Drop**: Visual feedback on drag over

### Responsive Design
- **Mobile-First**: Stacks to single column on mobile
- **2-Column Grid**: Desktop layout with responsive grid
- **Flexible Spacing**: Adapts padding and gaps for screen size
- **Touch-Friendly**: Larger touch targets on mobile

## 🔧 Validation Features

### Real-Time Validation
- Validates on blur and watches for changes
- Only shows errors for touched fields
- Character limit warnings (amber color when near limit)
- URL format validation for all URL fields
- Date range validation (end date must be after start date)

### Error Handling
- Clear error messages with icons
- Red error text and border highlighting
- Prevents form submission if validation fails
- Clears errors on reset

## 📊 Form Sections Organization

```
┌─────────────────────────────────────┐
│  Header with Icon & Title           │
├─────────────────────────────────────┤
│  ✓ Content Section                  │
│    - Title, Subtitle, Badge, Desc   │
├─────────────────────────────────────┤
│  ✓ Media Section                    │
│    - Image URL, Upload, Preview     │
│    - Alt Text                       │
├─────────────────────────────────────┤
│  ✓ Call-to-Action Section           │
│    - Button Text, Link, Open In     │
│    - Link ID, On Click URL          │
├─────────────────────────────────────┤
│  ✓ Display Settings Section         │
│    - Order, Status, Devices         │
│    - Start/End Dates                │
├─────────────────────────────────────┤
│  Actions: Cancel | Save Slide       │
└─────────────────────────────────────┘
```

## 🎯 PrimeVue Components Used

| Component | Purpose |
|-----------|---------|
| `InputText` | Text inputs with floating labels |
| `Textarea` | Multi-line description field |
| `InputNumber` | Display order input |
| `Dropdown` | Open link in selector |
| `InputSwitch` | Active/Inactive toggle |
| `Calendar` | Date pickers (start/end) |
| `MultiSelect` | Device visibility selector |
| `Button` | Submit/Cancel actions |
| `Message` | Success notification |
| `FloatLabel` | Floating label wrapper |

## 🎨 Tailwind CSS Classes

- **Gradients**: `bg-gradient-to-br`, `from-violet-600 to-purple-600`
- **Shadows**: `shadow-xl`, `shadow-lg shadow-violet-500/30`
- **Spacing**: `p-6 sm:p-8`, `gap-6`, `mb-8`
- **Responsive**: `grid-cols-1 md:grid-cols-2`
- **Transitions**: `transition-all duration-300`
- **Borders**: `border-2 border-dashed`, `rounded-2xl`

## 🔐 Data Structure

```typescript
{
  title: string,           // Required
  subtitle: string,        // Optional
  description: string,     // Optional
  image: string,          // Required (URL)
  altText: string,        // Optional
  tag: string,            // Optional
  ctaText: string,        // Optional
  ctaLink: string,        // Optional (URL)
  linkId: string,         // Optional
  onClick: string,        // Optional (URL)
  badge: string,          // Optional
  isActive: boolean,      // Default: true
  displayOrder: number,   // Default: 1
  openLinkIn: string,     // 'same' | 'new'
  startDate: Date | null, // Optional
  endDate: Date | null,   // Optional
  deviceVisibility: string[], // ['desktop', 'mobile', 'all']
}
```

## 🚀 Features Implemented

✅ 11 new fields added
✅ 2-column responsive grid layout
✅ Character counters on all text fields
✅ Real-time validation with error messages
✅ Floating labels for better UX
✅ Live image preview
✅ Drag & drop upload area
✅ Date pickers with validation
✅ Toggle switches for status
✅ Multi-select for device visibility
✅ Loading state on save button
✅ Cancel button to reset form
✅ Glassmorphism design
✅ Smooth animations and transitions
✅ Premium color palette
✅ Accessibility features (alt text, labels)
✅ Mobile responsive design
✅ Enterprise-grade UI/UX

## 📱 Responsive Breakpoints

- **Mobile**: Single column, full width
- **Tablet (md)**: 2-column grid where applicable
- **Desktop**: Full 2-column layout with optimal spacing

## 🎬 Animations

- **Slide In**: Form elements animate in on load
- **Drag Over**: Upload area highlights on drag
- **Loading**: Spinner on save button
- **Transitions**: All state changes use smooth transitions

## 🔄 Form Actions

1. **Save Slide**: Validates all fields, shows loading state, displays success message
2. **Cancel**: Resets all fields, clears errors, clears touched state
3. **Image Preview**: Updates automatically when valid URL is entered
4. **Drag & Drop**: Converts image file to data URL and updates preview

## 💡 Best Practices Implemented

- Semantic HTML with proper labels
- ARIA-friendly form structure
- Keyboard navigation support
- Touch-friendly on mobile
- Accessible color contrast
- Clear error messaging
- Helpful placeholder text
- Icon indicators for field types
- Logical field grouping
- Progressive disclosure of options

## 🎓 Internship/Showcase Value

This form demonstrates:
- Advanced Vue 3 composition API usage
- PrimeVue component integration
- Tailwind CSS mastery
- Form validation patterns
- State management with reactive()
- Real-time validation with watch()
- Responsive design principles
- Enterprise UI/UX patterns
- Accessibility best practices
- Modern design trends (glassmorphism, gradients)
