# 🎨 Cool CSS Features Added to Maharaja Restaurant Website

## ✨ New Animations Added

### 1. **Glow Animation**
```css
@keyframes glow - Creates a pulsing glow effect around elements
```
- Perfect for badges and important elements
- Usage: `.badge { animation: glow 1.5s ease-in-out; }`

### 2. **Float Animation**
```css
@keyframes float - Makes elements float up and down smoothly
```
- Used for icons and decorative elements
- Creates a smooth, natural floating motion

### 3. **Shimmer Animation**
```css
@keyframes shimmer - Creates a shimmering light sweep effect
```
- Adds a premium feel to text and backgrounds

### 4. **Shake Animation**
```css
@keyframes shake - Creates a subtle shaking effect
```
- Great for attention-grabbing elements

### 5. **Advanced Slide Animations**
- `slideFromLeft` - Slides element from left
- `slideFromRight` - Slides element from right
- Both use cubic-bezier for smooth easing

### 6. **Zoom & Scale Effects**
```css
@keyframes zoomIn - Smooth zoom in effect
@keyframes flip - 360-degree flip animation
@keyframes heartbeat - Heartbeat pulsing effect
```

---

## 🎯 Cool Card Styles

### Menu Cards
- **Gradient Background**: Linear gradient from white to light gray
- **Shimmer Overlay**: Light sweep effect on hover
- **Elevation**: Cards lift up on hover (translateY -15px)
- **Scale Effect**: Slight scale increase (1.02x)
- **Shadow**: Dynamic shadow with red glow

### Celebrity Cards
- **Image Zoom**: Images zoom and rotate on hover (1.15x scale)
- **Floating Effect**: Cards float up significantly on hover
- **Background Transition**: Smooth background shift on hover

### Order Option Cards
- **Radial Glow**: Radial gradient glow effect
- **3D Lift**: Cards lift with scale and shadow enhancement

---

## 🔘 Button Enhancements

### Outline Danger Buttons
- **Ripple Effect**: Expanding circle on hover (300px)
- **Color Transition**: Smooth color change to red
- **Elevation**: Lifts up on hover with enhanced shadow
- **Transform**: Smooth translateY animation

### Main Action Buttons
- **Gradient Background**: Red gradient (DC2F02 → C41E3A)
- **Shadow Enhancement**: Growing shadow on hover
- **3D Lift**: translateY(-4px) on hover
- **Scale Effect**: Subtle scale increase

---

## 📚 Badge Styles

### Enhanced Badges
- **Glow Effect**: Pulsing glow animation on hover
- **Scale Animation**: Grows to 1.15x on hover
- **Dynamic Shadow**: Red-tinted shadow
- **Background**: Linear gradient fill

---

## 🎬 Text & Typography Effects

### Gradient Text
- **Class**: `.gradient-text`
- Creates red gradient text (DC2F02 → C41E3A)
- Perfect for headings and important text

### Text Shadow Animation
- **Class**: `.text-shadow-animation`
- Adds glow effect on hover
- Creates neon-like effect

### Underline Animation
- **Class**: `.underline-animation`
- Scale animation for underline
- Starts from left and expands on hover

---

## 🔗 Link & Navigation Effects

### Navbar Enhancements
- **Gradient Background**: Dark gradient for depth
- **Border Underline**: Expanding bottom border on hover
- **Smooth Transitions**: All 0.3s cubic-bezier easing

### Footer Links
- **Gradient Top Border**: Line at footer top
- **Animated Underline**: Scale from left to right
- **Icon Animation**: Scale and rotate on parent hover

---

## 🎨 Color & Background Effects

### Gradient Backgrounds
- `.gradient-bg-dark` - Dark gradient for premium feel
- `.gradient-bg-light` - Light gradient for readability

### Glass Morphism Effect
```css
.glass {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
}
```
- Modern frosted glass effect
- Enhanced on hover with increased opacity

---

## 🔆 Shadow & Elevation Effects

### Shadow Elevation Levels
```css
.shadow-elevation-1 - Subtle shadow (2-12px on hover)
.shadow-elevation-2 - Medium shadow (4-15px on hover)
```
- Dynamic shadow growth on hover
- Cubic-bezier easing for smooth transition

---

## 🎪 Interactive Animations

### Fade In Effects
- `.fade-in-slow` - 1.5s animation
- `.fade-in-medium` - 1s animation
- `.fade-in-fast` - 0.6s animation

### Transform Effects
- `.skew-hover` - Skews element on hover (skewX -5deg)
- `.rotate-hover` - Rotates element on hover (5deg)
- `.scale-color-hover` - Scales and changes color

### Specialized Animations
- `.pulse-animate` - Pulsing effect
- `.float-animate` - Floating effect
- `.heart-beat` - Heartbeat rhythm
- `.flip-animation` - 360 flip
- `.slide-in-left/right` - Entrance animations
- `.zoom-in-animate` - Zoom entrance

---

## 📱 Responsive Enhancements

### Mobile Optimizations
- Adjusted font sizes for smaller screens
- Responsive button sizing
- Card spacing adjustments
- Optimized animations for touch devices

---

## 🌈 Color Palette Used

### Primary Colors
- **Red**: `#DC2F02` (Main brand color)
- **Dark Red**: `#C41E3A` (Hover/Secondary)
- **Black**: `#000000` (Background)
- **Dark Gray**: `#1a1a1a` (Contrast)

### Accent Colors
- **Light Gray**: `#d0d0d0` (Text)
- **White**: `#ffffff` (Contrast)

---

## ⚡ Performance Optimizations

### Smooth Scrolling
- HTML: `scroll-behavior: smooth;`
- Enhances UX during navigation

### Hardware Acceleration
- Uses `transform` and `opacity` for animations
- Better performance on all devices
- Avoids layout thrashing

### Media Queries
- Respects `prefers-reduced-motion`
- Responsive design breakpoints
- Mobile-first approach

---

## 🎬 CSS Classes for Elements

### Usage Examples

```html
<!-- Animated Menu Card -->
<div class="card menu-card shadow-elevation-2">
    <span class="badge bg-danger heart-beat">₹180</span>
</div>

<!-- Floating Icon -->
<i class="fas fa-star float-animate"></i>

<!-- Gradient Text -->
<h1 class="gradient-text">Special Offer</h1>

<!-- Animated Link -->
<a class="underline-animation">Learn More</a>

<!-- Smooth Fade In -->
<div class="fade-in-slow">Content</div>
```

---

## 🎯 Key Features Summary

✅ 15+ Custom Animations
✅ Gradient Effects Throughout
✅ Smooth Hover Transitions
✅ Shadow & Elevation Effects
✅ Color Change Animations
✅ Icon Animations
✅ Glass Morphism Effects
✅ Ripple Effects
✅ Text Shadow Effects
✅ 3D Transforms
✅ Mobile Responsive
✅ Performance Optimized
✅ Accessibility Compliant
✅ Smooth Scroll Behavior

---

**Created on**: February 9, 2026
**Website**: Maharaja Restaurant
**Theme**: Dark Mode with Red Accents
