# @samsularifin05/react-360-viewer

A modern, feature-rich React component for creating interactive 360° product views with TypeScript support.

[![npm version](https://img.shields.io/npm/v/@samsularifin05/react-360-viewer.svg)](https://www.npmjs.com/package/@samsularifin05/react-360-viewer)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

- 🎯 **TypeScript Support** - Full type safety
- ⚡ **Performance Optimized** - Lazy loading & image preloading
- 🎨 **Beautiful UI** - Modern loading skeleton with progress indicator
- ⌨️ **Keyboard Navigation** - Full keyboard control support
- 📱 **Mobile Friendly** - Touch gestures (swipe, pinch-to-zoom)
- 🔄 **Auto-Rotate** - Configurable auto-rotation
- 🎭 **Event Callbacks** - onRotate, onZoom, onLoad events
- ♿ **Accessible** - ARIA labels, keyboard focus, reduced motion support
- 🎬 **Momentum Scrolling** - Smooth, natural interactions
- 🌓 **Theme Support** - Light/dark button themes

## 📦 Installation

```bash
npm install @samsularifin05/react-360-viewer
```

## 🚀 Quick Start

```tsx
import React360Viewer from "@samsularifin05/react-360-viewer";

function App() {
  return (
    <React360Viewer
      amount={36}
      imagePath="/images/product"
      fileName="image-{index}.jpg"
      autoRotate={true}
      enableKeyboard={true}
    />
  );
}
```

## 📖 Examples

### Auto-Rotate with Keyboard Controls

```tsx
<React360Viewer
  amount={36}
  imagePath="/images/product"
  fileName="image-{index}.jpg"
  autoRotate={true}
  autoRotateSpeed={150}
  autoRotateDelay={2000}
  enableKeyboard={true}
  showLoadingProgress={true}
/>
```

### With Event Callbacks

```tsx
<React360Viewer
  amount={36}
  imagePath="/images/product"
  fileName="image-{index}.jpg"
  onRotate={(angle, frame) => console.log(`Angle: ${angle}°`)}
  onZoom={(scale) => console.log(`Zoom: ${scale}x`)}
  onLoad={() => console.log("Loaded!")}
/>
```

### Performance Optimized

```tsx
<React360Viewer
  amount={36}
  imagePath="/images/product"
  fileName="image-{index}.jpg"
  lazyLoad={true}
  preloadCount={5}
  quality="high"
  enableMomentum={true}
/>
```

## ⌨️ Keyboard Controls

| Key                | Action            |
| ------------------ | ----------------- |
| `←` `→`            | Rotate left/right |
| `↑` `↓` or `+` `-` | Zoom in/out       |
| `Space`            | Play/Pause        |
| `F`                | Toggle fullscreen |
| `R`                | Reset position    |

## 📋 Props

### Required Props

| Prop        | Type     | Description                                        |
| ----------- | -------- | -------------------------------------------------- |
| `amount`    | `number` | Number of images in the 360 sequence               |
| `imagePath` | `string` | Path to image directory                            |
| `fileName`  | `string` | Image filename pattern (use `{index}` placeholder) |

### Optional Props

| Prop           | Type      | Default   | Description            |
| -------------- | --------- | --------- | ---------------------- |
| `paddingIndex` | `boolean` | `false`   | Pad index with zeros   |
| `spinReverse`  | `boolean` | `false`   | Reverse spin direction |
| `boxShadow`    | `boolean` | `false`   | Show shadow            |
| `buttonClass`  | `string`  | `'light'` | Button theme           |
| `autoplay`     | `boolean` | `false`   | Auto-play on load      |
| `loop`         | `number`  | `1`       | Autoplay loops         |

> **Note:** Additional features like `lazyLoad`, `autoRotate`, `enableKeyboard`, and event callbacks are planned for v1.0.0. See [ROADMAP.md](./ROADMAP.md) for details.

### Event Callbacks

| Prop       | Type                                          | Description       |
| ---------- | --------------------------------------------- | ----------------- |
| `onRotate` | `(angle: number, frameIndex: number) => void` | Fired on rotation |
| `onZoom`   | `(scale: number) => void`                     | Fired on zoom     |
| `onLoad`   | `() => void`                                  | Fired when loaded |

## 🎨 Advanced Usage

See [EXAMPLES.md](./EXAMPLES.md) for more detailed examples and use cases.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT © [Samsul Arifin](https://github.com/samsularifin05)

## 🙏 Credits

Based on [react-360-view](https://github.com/rajeevgade/react-360) by Rajeev R. Gade

---

**Made with ❤️ by Samsul Arifin**
