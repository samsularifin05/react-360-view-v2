# React 360 Viewer - Usage Examples

## Basic Usage

```tsx
import React360Viewer from "@samsularifin05/react-360-viewer";

function App() {
  return (
    <React360Viewer
      amount={36}
      imagePath="/images/product"
      fileName="image-{index}.jpg"
    />
  );
}
```

## Example 1: Auto-Rotate with Keyboard Navigation

```tsx
<React360Viewer
  amount={36}
  imagePath="/images/product"
  fileName="image-{index}.jpg"
  // Auto-rotate features
  autoRotate={true}
  autoRotateSpeed={150} // Rotate every 150ms
  autoRotateDelay={2000} // Start after 2 seconds
  // Enable keyboard controls
  enableKeyboard={true}
  // Show loading progress
  showLoadingProgress={true}
/>
```

**Keyboard Controls:**

- `←` `→` - Rotate left/right
- `↑` `↓` or `+` `-` - Zoom in/out
- `Space` - Play/Pause
- `F` - Toggle fullscreen
- `R` - Reset position

## Example 2: Lazy Loading with Performance Optimization

```tsx
<React360Viewer
  amount={36}
  imagePath="/images/product"
  fileName="image-{index}.jpg"
  // Performance features
  lazyLoad={true} // Load images on demand
  preloadCount={5} // Preload 5 frames ahead
  quality="high" // Image quality: 'low' | 'medium' | 'high'
  // UX enhancements
  enableMomentum={true} // Smooth momentum scrolling
  showLoadingProgress={true}
/>
```

## Example 3: Event Callbacks

```tsx
function App() {
  const handleRotate = (angle: number, frameIndex: number) => {
    console.log(`Rotated to ${angle}°, Frame: ${frameIndex}`);
  };

  const handleZoom = (scale: number) => {
    console.log(`Zoom level: ${scale}x`);
  };

  const handleLoad = () => {
    console.log("360 viewer loaded!");
  };

  return (
    <React360Viewer
      amount={36}
      imagePath="/images/product"
      fileName="image-{index}.jpg"
      // Event callbacks
      onRotate={handleRotate}
      onZoom={handleZoom}
      onLoad={handleLoad}
    />
  );
}
```

## Example 4: All Features Combined

```tsx
<React360Viewer
  amount={36}
  imagePath="/images/product"
  fileName="image-{index}.jpg"
  // Performance
  lazyLoad={true}
  preloadCount={3}
  quality="medium"
  // Auto-rotate
  autoRotate={true}
  autoRotateSpeed={100}
  autoRotateDelay={3000}
  // Interaction
  enableKeyboard={true}
  enableMomentum={true}
  showLoadingProgress={true}
  // Callbacks
  onRotate={(angle, frame) => console.log(angle, frame)}
  onZoom={(scale) => console.log(scale)}
  onLoad={() => console.log("Ready!")}
  // Original features
  spinReverse={false}
  boxShadow={true}
  buttonClass="light"
  loop={3}
/>
```

## Props API Reference

| Prop           | Type      | Default      | Description                                        |
| -------------- | --------- | ------------ | -------------------------------------------------- |
| `amount`       | `number`  | **required** | Number of images in the 360 sequence               |
| `imagePath`    | `string`  | **required** | Path to image directory                            |
| `fileName`     | `string`  | **required** | Image filename pattern (use `{index}` placeholder) |
| `paddingIndex` | `boolean` | `false`      | Pad index with zeros (01, 02, etc.)                |
| `boxShadow`    | `boolean` | `false`      | Show shadow under the viewer                       |
| `autoplay`     | `boolean` | `false`      | Auto-play on load                                  |
| `spinReverse`  | `boolean` | `false`      | Reverse spin direction                             |
| `buttonClass`  | `string`  | `'light'`    | Button theme: 'light' or 'dark'                    |
| `loop`         | `number`  | `1`          | Number of loops for autoplay                       |

### New Features

| Prop                  | Type                                          | Default    | Description                           |
| --------------------- | --------------------------------------------- | ---------- | ------------------------------------- |
| `lazyLoad`            | `boolean`                                     | `false`    | Enable lazy loading of images         |
| `preloadCount`        | `number`                                      | `3`        | Number of frames to preload ahead     |
| `autoRotate`          | `boolean`                                     | `false`    | Auto-rotate the viewer                |
| `autoRotateSpeed`     | `number`                                      | `100`      | Rotation speed in milliseconds        |
| `autoRotateDelay`     | `number`                                      | `2000`     | Delay before auto-rotate starts (ms)  |
| `enableKeyboard`      | `boolean`                                     | `true`     | Enable keyboard navigation            |
| `enableMomentum`      | `boolean`                                     | `false`    | Enable momentum scrolling             |
| `showLoadingProgress` | `boolean`                                     | `true`     | Show loading progress indicator       |
| `quality`             | `'low' \| 'medium' \| 'high'`                 | `'medium'` | Image quality setting                 |
| `onRotate`            | `(angle: number, frameIndex: number) => void` | -          | Callback when rotation changes        |
| `onZoom`              | `(scale: number) => void`                     | -          | Callback when zoom changes            |
| `onLoad`              | `() => void`                                  | -          | Callback when viewer finishes loading |

## Advanced Usage

### With State Management

```tsx
function ProductViewer() {
  const [currentAngle, setCurrentAngle] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div>
      <div className="viewer-info">
        <p>Angle: {currentAngle}°</p>
        <p>Zoom: {zoomLevel.toFixed(2)}x</p>
        <p>Status: {isLoaded ? "Ready" : "Loading..."}</p>
      </div>

      <React360Viewer
        amount={36}
        imagePath="/images/product"
        fileName="image-{index}.jpg"
        onRotate={(angle, frame) => setCurrentAngle(angle)}
        onZoom={(scale) => setZoomLevel(scale)}
        onLoad={() => setIsLoaded(true)}
        enableKeyboard={true}
        autoRotate={true}
      />
    </div>
  );
}
```

### Custom Loading Indicator

The viewer now includes a beautiful built-in loading skeleton with circular progress. It automatically shows during image loading when `showLoadingProgress={true}`.

### Responsive Design

The viewer is fully responsive and adapts to different screen sizes. It includes:

- Touch gestures for mobile (swipe to rotate, pinch to zoom)
- Keyboard controls for desktop
- Automatic fullscreen support
- Mobile-optimized UI

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Performance Tips

1. **Use lazy loading** for large image sets (30+ images)
2. **Optimize images** - compress and use appropriate dimensions
3. **Set preloadCount** based on your use case (3-5 is optimal)
4. **Choose quality wisely** - 'medium' is good for most cases
5. **Enable momentum** for smoother user experience

## Accessibility

The viewer includes:

- ARIA labels for screen readers
- Keyboard navigation support
- Focus indicators
- Reduced motion support (respects `prefers-reduced-motion`)

## License

MIT
