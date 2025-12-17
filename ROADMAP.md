# React 360 Viewer - Roadmap

## Current Version: 0.1.0

### ✅ Implemented Features

- ✅ 360° rotation with mouse/touch
- ✅ Zoom in/out functionality
- ✅ Pan mode
- ✅ Fullscreen support
- ✅ Autoplay with loop
- ✅ Reverse spin
- ✅ Mobile touch gestures
- ✅ Customizable button themes
- ✅ TypeScript support
- ✅ React 16-19 compatibility

## 🚀 Planned Features (v1.0.0)

### Performance Enhancements

- [ ] **Lazy Loading** - Load images on demand
- [ ] **Image Preloading** - Preload next/previous frames
- [ ] **WebP Support** - Automatic format detection
- [ ] **Memory Management** - Cleanup unused frames

### UX Improvements

- [ ] **Loading Skeleton** - Beautiful loading animation with progress
- [ ] **Keyboard Navigation** - Arrow keys, zoom shortcuts
- [ ] **Auto-Rotate** - Configurable auto-rotation
- [ ] **Momentum Scrolling** - Inertia-based drag
- [ ] **Double-tap Zoom** - Mobile-friendly zoom gesture

### Developer Experience

- [ ] **Event Callbacks** - `onRotate`, `onZoom`, `onLoad`
- [ ] **Quality Settings** - Low/Medium/High presets
- [ ] **Custom Hooks** - `useImageLoader`, `useGestures`
- [ ] **Headless Mode** - Render props pattern

### Advanced Features

- [ ] **Hotspots** - Interactive markers
- [ ] **Annotations** - Text/icon labels
- [ ] **Thumbnail Strip** - Frame overview
- [ ] **Bookmark Angles** - Save favorite views
- [ ] **Screenshot** - Capture current view
- [ ] **Comparison Mode** - Side-by-side views

### Accessibility

- [ ] **ARIA Labels** - Screen reader support
- [ ] **Keyboard Focus** - Visible indicators
- [ ] **Reduced Motion** - Respect user preferences
- [ ] **High Contrast** - Better visibility

## 📋 Implementation Plan

### Phase 1: Core Optimizations (v0.2.0)

Target: Q1 2025

- Lazy loading
- Loading skeleton
- Keyboard navigation
- Event callbacks

### Phase 2: Enhanced UX (v0.5.0)

Target: Q2 2025

- Auto-rotate
- Momentum scrolling
- Quality settings
- Performance monitoring

### Phase 3: Advanced Features (v1.0.0)

Target: Q3 2025

- Hotspots & annotations
- Thumbnail strip
- Bookmark system
- Screenshot capability

### Phase 4: Accessibility & Polish (v1.1.0)

Target: Q4 2025

- Full ARIA support
- Keyboard focus management
- Reduced motion
- Theme system

## 🤝 Contributing

Want to help implement these features? Check out our [Contributing Guide](./CONTRIBUTING.md)!

## 📝 Notes

The TypeScript interfaces in the codebase already include these planned features for better IDE autocomplete and documentation. They will be implemented gradually in upcoming releases.

Current implementation status can be tracked in [GitHub Issues](https://github.com/samsularifin05/react-360-view-v2/issues).
