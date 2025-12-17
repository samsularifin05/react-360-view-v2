import React from "react";

import React360Viewer from "./React360Viewer";

function App() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 mb-4 card p-0">
          <div className="v360-header text-light bg-dark">
            <span className="v360-header-title">
              🎯 Enhanced Features Demo - Keyboard + Callbacks
            </span>
            <span className="v360-header-description">
              Try: ← → arrows to rotate, ↑ ↓ to zoom, Space to play/pause, F for
              fullscreen, R to reset
            </span>
          </div>
          <React360Viewer
            amount={36}
            imagePath="https://scaleflex.airstore.io/demo/360-car"
            fileName="iris-{index}.jpeg"
            spinReverse
            buttonClass="dark"
            enableKeyboard={true}
            onRotate={(angle, frame) =>
              console.log(`Rotated to ${angle.toFixed(1)}°, Frame: ${frame}`)
            }
            onZoom={(scale) => console.log(`Zoom level: ${scale.toFixed(2)}x`)}
            onLoad={() => console.log("✅ 360 viewer loaded!")}
            showToolbar={true}
          />
        </div>
      </div>
      <div className="row">
        <div className="col-12 mb-4 text-center card">
          <h4>More Examples</h4>
          <p>
            A simple, interactive resource that can be used to provide a virtual
            tour of your product.
          </p>
          <p>100% Mobile Responsive with Touch Actions</p>
          <p>
            Features include Zoom, Pan, Autoplay, Loop, Crop, Reverse Spin,
            Show/Hide Header, and more.{" "}
            <a href="https://github.com/rajeevgade/react-360">
              Click here for more information.
            </a>{" "}
          </p>
        </div>
        <div className="col-12 col-md-6 mb-4 card p-0">
          <div className="v360-header text-light bg-dark">
            <span className="v360-header-title">36 Images</span>
            <span className="v360-header-description"></span>
          </div>
          <React360Viewer
            amount={36}
            imagePath="https://scaleflex.airstore.io/demo/chair-360-36"
            fileName="chair_{index}.jpg?v1"
            buttonClass="dark"
          />
        </div>
        <div className="col-12 col-md-6 mb-4 card p-0">
          <React360Viewer
            amount={72}
            imagePath="https://scaleflex.airstore.io/demo/chair-360-72"
            fileName="chair_{index}.jpg?v1"
            showHeader={false}
            showToolbar={false}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
