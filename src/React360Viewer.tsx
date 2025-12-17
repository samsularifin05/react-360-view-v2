import React, { Component } from "react";
import Button from "./components/Button";
import "./style.css";

declare global {
  interface CanvasRenderingContext2D {
    transformedPoint(x: number, y: number): DOMPoint;
  }
}

interface Props {
  amount: number;
  imagePath: string;
  fileName: string;
  paddingIndex?: boolean;
  boxShadow?: boolean;
  autoplay?: boolean;
  spinReverse?: boolean;
  buttonClass?: string;
  loop?: number;

  // Enhanced features
  enableKeyboard?: boolean;
  onRotate?: (angle: number, frameIndex: number) => void;
  onZoom?: (scale: number) => void;
  onLoad?: () => void;

  // UI visibility
  showHeader?: boolean;
  showToolbar?: boolean;
}

interface State {
  lastX: number;
  lastY: number;
  minScale: number;
  maxScale: number;
  scale: number;
  customOffset: number;
  currentScale: number;
  currentTopPosition: number;
  currentLeftPosition: number;
  selectMenuOption: number;
  currentImage: string | null;
  dragging: boolean;
  canvas: HTMLCanvasElement | null;
  ctx: CanvasRenderingContext2D | null;
  dragStart: DOMPoint | null;
  currentCanvasImage: HTMLImageElement | null;
  isFullScreen: boolean;
  viewPortElementWidth: number | null;
  movementStart: number;
  movement: boolean;
  dragSpeed: number;
  speedFactor: number;
  activeImage: number;
  stopAtEdges: boolean;
  panmode: boolean;
  currentLoop: number;
  loopTimeoutId: number;
  playing: boolean;
  imagesLoaded: boolean;
  lastTouchDistance: number | null;
  loadingProgress: number;
}

class React360Viewer extends Component<Props, State> {
  private viewPercentageRef: React.RefObject<HTMLParagraphElement | null>;
  private viewPortElementRef: HTMLDivElement | null;
  private canvas: HTMLCanvasElement | null;
  private ctx: CanvasRenderingContext2D | null;
  private isMobile: boolean;
  private imageData: string[];
  private images: HTMLImageElement[];
  private loadedImages: number;
  private viewerPercentage: HTMLElement | null;
  private currentImage: string | null;
  private currentLeftPosition: number;
  private currentTopPosition: number;
  private currentCanvasImage: HTMLImageElement | null;
  private centerX: number;
  private centerY: number;
  private movementStart: number;
  private movement: boolean;
  private speedFactor: number;
  private activeImage: number;
  private stopAtEdges: boolean;
  private dragStart: DOMPoint | null;
  private viewerContainerRef: HTMLDivElement | null;
  private imageContainerRef: HTMLCanvasElement | null;
  private dragging: boolean;
  private currentScale: number;
  private lastTouchDistance: number | null;

  constructor(props: Props) {
    super(props);
    this.viewPercentageRef = React.createRef<HTMLParagraphElement>();
    this.viewPortElementRef = null;
    this.canvas = null;
    this.ctx = null;
    this.isMobile = false;
    this.imageData = [];
    this.images = [];
    this.loadedImages = 0;
    this.viewerPercentage = null;
    this.currentImage = null;
    this.currentLeftPosition = 0;
    this.currentTopPosition = 0;
    this.currentCanvasImage = null;
    this.centerX = 0;
    this.centerY = 0;
    this.movementStart = 0;
    this.movement = false;
    this.speedFactor = 13;
    this.activeImage = 1;
    this.stopAtEdges = false;
    this.dragStart = null;
    this.viewerContainerRef = null;
    this.imageContainerRef = null;
    this.dragging = false;
    this.currentScale = 1;
    this.lastTouchDistance = null;

    this.state = {
      lastX: 0,
      lastY: 0,
      minScale: 0.5,
      maxScale: 4,
      scale: 0.2,
      customOffset: 10,
      currentScale: 1,
      currentTopPosition: 0,
      currentLeftPosition: 0,
      selectMenuOption: 1,
      currentImage: null,
      dragging: false,
      canvas: null,
      ctx: null,
      dragStart: null,
      currentCanvasImage: null,
      isFullScreen: false,
      viewPortElementWidth: null,
      movementStart: 0,
      movement: false,
      dragSpeed: 150,
      speedFactor: 13,
      activeImage: 1,
      stopAtEdges: false,
      panmode: false,
      currentLoop: 0,
      loopTimeoutId: 0,
      playing: false,
      imagesLoaded: false,
      lastTouchDistance: null,
      loadingProgress: 0,
    };
  }

  componentDidMount() {
    this.disableZoomin();

    this.viewerPercentage = this.viewPercentageRef.current;
    if (this.viewerContainerRef) {
      this.viewPortElementRef = this.viewerContainerRef.getElementsByClassName(
        "v360-viewport-container"
      )[0] as HTMLDivElement;
    }

    // Add keyboard navigation
    if (this.props.enableKeyboard !== false) {
      document.addEventListener("keydown", this.handleKeyDown);
    }

    this.fetchData();
  }

  componentWillUnmount() {
    if (this.props.enableKeyboard !== false) {
      document.removeEventListener("keydown", this.handleKeyDown);
    }
    if (this.state.loopTimeoutId) {
      clearInterval(this.state.loopTimeoutId);
    }
  }

  handleKeyDown = (e: KeyboardEvent) => {
    if (
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "+",
        "-",
        "=",
      ].includes(e.key)
    ) {
      e.preventDefault();
    }

    switch (e.key) {
      case "Escape":
        // Exit fullscreen when ESC is pressed
        if (this.state.isFullScreen) {
          this.toggleFullScreen();
        }
        break;
      case "ArrowLeft":
        this.prev();
        break;
      case "ArrowRight":
        this.next();
        break;
      case "ArrowUp":
      case "+":
      case "=":
        this.zoomIn();
        break;
      case "ArrowDown":
      case "-":
        this.zoomOut();
        break;
      case " ":
        e.preventDefault();
        this.togglePlay();
        break;
      case "f":
      case "F":
        this.toggleFullScreen();
        break;
      case "r":
      case "R":
        this.resetPosition();
        break;
    }
  };

  fetchData() {
    for (let i = 1; i <= this.props.amount; i++) {
      const imageIndex = this.props.paddingIndex ? this.lpad(i, "0", 2) : i;
      const fileName = this.props.fileName.replace(
        "{index}",
        imageIndex.toString()
      );
      const filePath = `${this.props.imagePath}/${fileName}`;
      this.imageData.push(filePath);
    }

    this.preloadImages();
  }

  lpad(str: string | number, padString: string, length: number) {
    let strString = str.toString();
    while (strString.length < length) strString = padString + strString;
    return strString;
  }

  preloadImages() {
    if (this.imageData.length) {
      try {
        //this.props.amount = this.imageData.length;
        this.imageData.forEach((src) => {
          this.addImage(src);
        });
      } catch (error: any) {
        console.error(
          `Something went wrong while loading images: ${error.message}`
        );
      }
    } else {
      console.log("No Images Found");
    }
  }

  addImage(resultSrc: string) {
    const image = new Image();
    image.src = resultSrc;
    //image.crossOrigin='anonymous'
    image.onload = this.onImageLoad.bind(this);
    image.onerror = this.onImageLoad.bind(this);
    this.images.push(image);
  }

  onImageLoad(event: Event | string) {
    const percentage = Math.round(
      (this.loadedImages / this.props.amount) * 100
    );
    this.loadedImages += 1;
    this.updatePercentageInLoader(percentage);
    if (this.loadedImages === this.props.amount) {
      this.onAllImagesLoaded(event);
    } else if (this.loadedImages === 1) {
      //this.onFirstImageLoaded(event);
      console.log("load first image");
    }
  }

  updatePercentageInLoader(percentage: number) {
    /* if (this.loader) {
            this.loader.style.width = percentage + '%';
        }
        if (this.view360Icon) {
            this.view360Icon.innerText = percentage + '%';
        } */
    //console.log(percentage)
    if (this.viewerPercentage) {
      this.viewerPercentage.innerHTML = percentage + "%";
    }
    //console.log(percentage + '%')
  }

  onAllImagesLoaded(e: any) {
    this.setState({ imagesLoaded: true });

    this.initData();

    // Trigger onLoad callback
    if (this.props.onLoad) {
      this.props.onLoad();
    }
  }

  initData() {
    //console.log(this.imageContainerRef)
    this.canvas = this.imageContainerRef;
    if (this.canvas) {
      this.ctx = this.canvas.getContext("2d");
    }
    //console.log('initialize data here')

    this.attachEvents();

    this.checkMobile();
    this.loadInitialImage();

    this.setState({ playing: this.props.autoplay });
  }

  attachEvents() {
    if (this.state.panmode) {
      this.bindPanModeEvents();
    } else {
      this.bind360ModeEvents();
    }
  }

  bindPanModeEvents() {
    this.viewPortElementRef.removeEventListener("touchend", this.touchEnd);
    this.viewPortElementRef.removeEventListener("touchstart", this.touchStart);
    this.viewPortElementRef.removeEventListener("touchmove", this.touchMove);

    this.viewPortElementRef.addEventListener("touchend", this.stopDragging);
    this.viewPortElementRef.addEventListener("touchstart", this.startDragging);
    this.viewPortElementRef.addEventListener("touchmove", this.doDragging);

    this.viewPortElementRef.removeEventListener("mouseup", this.stopMoving);
    this.viewPortElementRef.removeEventListener("mousedown", this.startMoving);
    this.viewPortElementRef.removeEventListener("mousemove", this.doMoving);

    this.viewPortElementRef.addEventListener("mouseup", this.stopDragging);
    this.viewPortElementRef.addEventListener("mousedown", this.startDragging);
    this.viewPortElementRef.addEventListener("mousemove", this.doDragging);
  }

  bind360ModeEvents() {
    this.viewPortElementRef.removeEventListener("touchend", this.stopDragging);
    this.viewPortElementRef.removeEventListener(
      "touchstart",
      this.startDragging
    );
    this.viewPortElementRef.removeEventListener("touchmove", this.doDragging);

    this.viewPortElementRef.addEventListener("touchend", this.touchEnd);
    this.viewPortElementRef.addEventListener("touchstart", this.touchStart);
    this.viewPortElementRef.addEventListener("touchmove", this.touchMove);

    this.viewPortElementRef.removeEventListener("mouseup", this.stopDragging);
    this.viewPortElementRef.removeEventListener(
      "mousedown",
      this.startDragging
    );
    this.viewPortElementRef.removeEventListener("mousemove", this.doDragging);

    this.viewPortElementRef.addEventListener("mouseup", this.stopMoving);
    this.viewPortElementRef.addEventListener("mousedown", this.startMoving);
    this.viewPortElementRef.addEventListener("mousemove", this.doMoving);
  }

  startDragging = (evt: MouseEvent | TouchEvent) => {
    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
    document.body.style.userSelect = "none";
    document.body.style.userSelect = "none";
    //@ts-ignore
    document.body.style.mozUserSelect = "none";
    this.setLastPositions(evt);

    this.dragStart = this.ctx.transformedPoint(
      this.state.lastX,
      this.state.lastY
    );
  };

  setLastPositions(evt: any) {
    if (this.isMobile) {
      this.setState({
        lastX:
          evt.touches[0].offsetX ||
          evt.touches[0].pageX - this.canvas!.offsetLeft,
        lastY:
          evt.touches[0].offsetY ||
          evt.touches[0].pageY - this.canvas!.offsetTop,
      });
    } else {
      this.setState({
        lastX: evt.offsetX || evt.pageX - this.canvas!.offsetLeft,
        lastY: evt.offsetY || evt.pageY - this.canvas!.offsetTop,
      });
    }
  }

  doDragging = (evt) => {
    this.setLastPositions(evt);

    if (this.dragStart) {
      let pt = this.ctx.transformedPoint(this.state.lastX, this.state.lastY);
      this.ctx.translate(pt.x - this.dragStart.x, pt.y - this.dragStart.y);
      //redraw();
      this.redraw();
    }
  };

  stopDragging = (evt) => {
    this.dragging = false;
    this.dragStart = null;
  };

  checkMobile() {
    this.isMobile = !!("ontouchstart" in window || navigator.maxTouchPoints);
  }

  loadInitialImage() {
    this.currentImage = this.imageData[0];
    this.setImage();
  }

  setImage(cached = false) {
    this.currentLeftPosition = this.currentTopPosition = 0;

    if (!cached) {
      this.currentCanvasImage = new Image();
      this.currentCanvasImage.crossOrigin = "anonymous";
      this.currentCanvasImage.src = this.currentImage!;
      this.currentCanvasImage.onload = () => {
        let viewportElement = this.viewPortElementRef!.getBoundingClientRect();
        this.canvas!.width = this.state.isFullScreen
          ? viewportElement.width
          : this.currentCanvasImage!.width;
        this.canvas!.height = this.state.isFullScreen
          ? viewportElement.height
          : this.currentCanvasImage!.height;
        this.trackTransforms(this.ctx!);
        this.redraw();
      };
      this.currentCanvasImage.onerror = () => {
        console.log("cannot load this image");
      };
    } else {
      this.currentCanvasImage = this.images[0];
      let viewportElement = this.viewPortElementRef!.getBoundingClientRect();
      this.canvas!.width = this.state.isFullScreen
        ? viewportElement.width
        : this.currentCanvasImage.width;
      this.canvas!.height = this.state.isFullScreen
        ? viewportElement.height
        : this.currentCanvasImage.height;
      this.trackTransforms(this.ctx!);
      this.redraw();
    }
  }

  redraw() {
    try {
      if (!this.ctx || !this.canvas || !this.currentCanvasImage) return;
      let p1 = this.ctx!.transformedPoint(0, 0);
      let p2 = this.ctx!.transformedPoint(
        this.canvas!.width,
        this.canvas!.height
      );
      let hRatio = this.canvas!.width / this.currentCanvasImage!.width;
      let vRatio = this.canvas!.height / this.currentCanvasImage!.height;
      let ratio = Math.min(hRatio, vRatio);
      let centerShift_x =
        (this.canvas!.width - this.currentCanvasImage!.width * ratio) / 2;
      let centerShift_y =
        (this.canvas!.height - this.currentCanvasImage!.height * ratio) / 2;
      this.ctx!.clearRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
      this.centerX = (this.currentCanvasImage!.width * ratio) / 2;
      this.centerY = (this.currentCanvasImage!.height * ratio) / 2;

      //center image
      this.ctx!.drawImage(
        this.currentCanvasImage!,
        this.currentLeftPosition,
        this.currentTopPosition,
        this.currentCanvasImage!.width,
        this.currentCanvasImage!.height,
        centerShift_x,
        centerShift_y,
        this.currentCanvasImage!.width * ratio,
        this.currentCanvasImage!.height * ratio
      );
      //this.addHotspots()
    } catch (e) {
      this.trackTransforms(this.ctx!);
    }
  }

  trackTransforms(ctx: CanvasRenderingContext2D) {
    return new Promise((resolve) => {
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      var xform: any = svg.createSVGMatrix();
      (this.ctx as any).getTransform = function () {
        return xform;
      };

      var savedTransforms: any[] = [];
      var save = ctx.save;
      (this.ctx as any).save = () => {
        savedTransforms.push(xform.translate(0, 0));
        return save.call(this.ctx!);
      };
      var restore = ctx.restore;
      (this.ctx as any).restore = () => {
        xform = savedTransforms.pop();
        if (this.ctx) return restore.call(this.ctx);
      };
      var scale = (this.ctx as any).scale;
      (this.ctx as any).scale = (sx: number, sy: number) => {
        xform = xform.scaleNonUniform(sx, sy);
        return scale.call(this.ctx!, sx, sy);
      };
      var rotate = (this.ctx as any).rotate;
      (this.ctx as any).rotate = (radians: number) => {
        xform = xform.rotate((radians * 180) / Math.PI);
        return rotate.call(this.ctx!, radians);
      };
      var translate = (this.ctx as any).translate;
      (this.ctx as any).translate = (dx: number, dy: number) => {
        xform = xform.translate(dx, dy);
        return translate.call(this.ctx!, dx, dy);
      };
      var transform = (this.ctx as any).transform;
      (this.ctx as any).transform = (
        a: any,
        b: any,
        c: any,
        d: any,
        e: any,
        f: any
      ) => {
        var m2 = svg.createSVGMatrix();
        m2.a = a;
        m2.b = b;
        m2.c = c;
        m2.d = d;
        m2.e = e;
        m2.f = f;
        xform = xform.multiply(m2);
        return transform.call(this.ctx!, a, b, c, d, e, f);
      };
      var setTransform = (this.ctx as any).setTransform;
      (this.ctx as any).setTransform = (
        a: any,
        b: any,
        c: any,
        d: any,
        e: any,
        f: any
      ) => {
        xform.a = a;
        xform.b = b;
        xform.c = c;
        xform.d = d;
        xform.e = e;
        xform.f = f;
        return setTransform.call(this.ctx!, a, b, c, d, e, f);
      };
      var pt = svg.createSVGPoint();
      (this.ctx as any).transformedPoint = (x: any, y: any) => {
        pt.x = x;
        pt.y = y;
        return pt.matrixTransform(xform.inverse());
      };
      resolve(this.ctx);
    });
  }

  prev = (e?: any) => {
    //console.log(this.currentLeftPosition)
    /* this.setState({
            currentLeftPosition: 10
        }) */
    //this.currentLeftPosition = 10
    this.props.spinReverse ? this.turnRight() : this.turnLeft();
  };

  next = (e?: any) => {
    this.props.spinReverse ? this.turnLeft() : this.turnRight();
  };

  resetPosition = () => {
    this.currentScale = 1;
    this.activeImage = 1;
    this.setImage(true);
  };

  turnLeft() {
    this.moveActiveIndexDown(1);
  }

  turnRight() {
    this.moveActiveIndexUp(1);
  }

  moveActiveIndexUp(itemsSkipped) {
    if (this.stopAtEdges) {
      if (this.activeImage + itemsSkipped >= this.props.amount) {
        this.activeImage = this.props.amount;
      } else {
        this.activeImage += itemsSkipped;
      }
    } else {
      this.activeImage =
        (this.activeImage + itemsSkipped) % this.props.amount ||
        this.props.amount;
    }

    this.update();
  }

  moveActiveIndexDown(itemsSkipped) {
    if (this.stopAtEdges) {
      if (this.activeImage - itemsSkipped <= 1) {
        this.activeImage = 1;
      } else {
        this.activeImage -= itemsSkipped;
      }
    } else {
      if (this.activeImage - itemsSkipped < 1) {
        this.activeImage =
          this.props.amount + (this.activeImage - itemsSkipped);
      } else {
        this.activeImage -= itemsSkipped;
      }
    }

    this.update();
  }

  update() {
    const image = this.images[this.activeImage - 1];
    this.currentCanvasImage = image;
    this.redraw();

    // Trigger onRotate callback
    if (this.props.onRotate) {
      const angle = ((this.activeImage - 1) / this.props.amount) * 360;
      this.props.onRotate(angle, this.activeImage);
    }
  }

  zoomImage = (evt: any) => {
    // Only zoom if Ctrl key is pressed (pinch-to-zoom gesture)
    // This prevents normal touchpad scroll from triggering zoom
    if (!evt.ctrlKey) {
      return;
    }

    this.setState({
      lastX: evt.offsetX || evt.pageX - this.canvas.offsetLeft,
      lastY: evt.offsetY || evt.pageY - this.canvas.offsetTop,
    });

    var delta = evt.wheelDelta
      ? evt.wheelDelta / 40
      : evt.deltaY
      ? -evt.deltaY
      : 0;

    if (delta) this.zoom(delta);
    //return evt.preventDefault() && false;
  };

  zoomIn = (evt?: any) => {
    if (evt) {
      evt.preventDefault();
      evt.stopPropagation();
    }
    this.setState({
      lastX: this.centerX,
      lastY: this.centerY,
    });
    //this.lastY = this.centerY
    this.zoom(2);
  };
  zoomOut = (evt?: any) => {
    if (evt) {
      evt.preventDefault();
      evt.stopPropagation();
    }
    this.setState({
      lastX: this.centerX,
      lastY: this.centerY,
    });
    this.zoom(-2);
  };

  zoom(clicks: number) {
    //console.log(this.lastX + ' - ' + this.lastY)
    let factor = Math.pow(1.01, clicks);
    //console.log(factor)
    if (factor > 1) {
      this.currentScale += factor;
    } else {
      if (this.currentScale - factor > 1) this.currentScale -= factor;
      else this.currentScale = 1;
    }

    if (this.currentScale > 1) {
      // @ts-ignore
      let pt = this.ctx!.transformedPoint(this.state.lastX, this.state.lastY);
      this.ctx!.translate(pt.x, pt.y);

      //console.log(this.currentScale)
      this.ctx!.scale(factor, factor);
      this.ctx!.translate(-pt.x, -pt.y);
      this.redraw();
    }

    // Trigger onZoom callback
    if (this.props.onZoom) {
      this.props.onZoom(this.currentScale);
    }
  }

  disableZoomin() {
    document.addEventListener("gesturestart", function (e) {
      e.preventDefault();
      document.body.style.zoom = "0.99";
    });
    document.addEventListener("gesturechange", function (e) {
      e.preventDefault();
      document.body.style.zoom = "0.99";
    });

    document.addEventListener("gestureend", function (e) {
      e.preventDefault();
      document.body.style.zoom = "1";
    });
  }

  onMove(pageX: number) {
    if (pageX - this.movementStart >= this.speedFactor) {
      let itemsSkippedRight =
        Math.floor((pageX - this.movementStart) / this.speedFactor) || 1;

      this.movementStart = pageX;
      if (this.props.spinReverse) {
        this.moveActiveIndexDown(itemsSkippedRight);
      } else {
        this.moveActiveIndexUp(itemsSkippedRight);
      }
      this.redraw();
    } else if (this.movementStart - pageX >= this.speedFactor) {
      let itemsSkippedLeft =
        Math.floor((this.movementStart - pageX) / this.speedFactor) || 1;

      this.movementStart = pageX;
      if (this.props.spinReverse) {
        this.moveActiveIndexUp(itemsSkippedLeft);
      } else {
        this.moveActiveIndexDown(itemsSkippedLeft);
      }
      this.redraw();
    }
  }

  startMoving = (evt) => {
    this.movement = true;
    this.movementStart = evt.pageX;
    this.viewPortElementRef.style.cursor = "grabbing";
  };

  doMoving = (evt) => {
    if (this.movement) {
      this.onMove(evt.clientX);
    }
  };

  stopMoving = (evt) => {
    this.movement = false;
    this.movementStart = 0;
    this.viewPortElementRef.style.cursor = "grab";
  };

  touchStart = (evt) => {
    if (evt.touches.length === 1) {
      this.movementStart = evt.touches[0].clientX;
    } else if (evt.touches.length === 2) {
      // Pinch started
      const dist = this.getTouchDistance(evt.touches);
      this.setState({ lastTouchDistance: dist });
    }
  };

  touchMove = (evt) => {
    if (evt.touches.length === 1) {
      this.onMove(evt.touches[0].clientX);
    } else if (evt.touches.length === 2 && this.state.lastTouchDistance) {
      // Pinching
      const dist = this.getTouchDistance(evt.touches);
      const delta = dist - this.state.lastTouchDistance;
      if (Math.abs(delta) > 10) {
        // Threshold
        this.setState({
          lastX: evt.touches[0].clientX,
          lastY: evt.touches[0].clientY,
        });
        if (delta > 0) {
          this.zoomIn();
        } else {
          this.zoomOut();
        }
        this.setState({ lastTouchDistance: dist });
      }
    }
  };

  touchEnd = () => {
    this.movementStart = 0;
    this.setState({ lastTouchDistance: null });
    this.pinchOut();
  };

  getTouchDistance(touches) {
    const touch1 = touches[0];
    const touch2 = touches[1];
    return Math.sqrt(
      Math.pow(touch1.clientX - touch2.clientX, 2) +
        Math.pow(touch1.clientY - touch2.clientY, 2)
    );
  }

  play = (e?: any) => {
    this.setState({
      loopTimeoutId: window.setInterval(
        () => this.loopImages(),
        this.state.dragSpeed
      ),
    });
  };

  onSpin() {
    if (this.state.playing || this.state.loopTimeoutId) {
      this.stop();
    }
  }

  stop() {
    if (this.activeImage === 1) {
      this.setState({ currentLoop: 0 });
    }
    this.setState({ playing: false });
    window.clearTimeout(this.state.loopTimeoutId);
  }

  loopImages() {
    let loop = this.props.loop ? this.props.loop : 1;

    if (this.activeImage === 1) {
      if (this.state.currentLoop === loop) {
        this.stop();
      } else {
        this.setState({ currentLoop: this.state.currentLoop + 1 });

        this.next();
      }
    } else {
      this.next();
    }
  }

  togglePlay = (e?: any) => {
    this.setState({ playing: !this.state.playing });
  };

  togglePanMode = () => {
    this.setState({ panmode: !this.state.panmode });
  };

  toggleFullScreen = (e?: any) => {
    this.setState({ isFullScreen: !this.state.isFullScreen });
  };

  componentDidUpdate(prevProps, prevState) {
    if (this.state.currentLeftPosition !== prevState.currentLeftPosition) {
      console.log("Left Position Changed");
    }

    if (this.state.panmode !== prevState.panmode) {
      this.attachEvents();
    }

    if (this.state.playing !== prevState.playing) {
      if (!this.state.playing) {
        this.stop();
      } else {
        this.play();
      }
    }
    if (this.state.isFullScreen !== prevState.isFullScreen) {
      if (!this.state.isFullScreen) {
        //exit full screen
        this.viewerContainerRef.classList.remove("v360-main");
        this.viewerContainerRef.classList.remove("v360-fullscreen");
      } else {
        //enter full screen
        this.viewerContainerRef.classList.add("v360-main");
        this.viewerContainerRef.classList.add("v360-fullscreen");
      }
      this.setImage();
    }
  }

  handlePinch = (e: any) => {
    if (e.scale < this.currentScale) {
      // zoom in
      this.zoomIn(e);
    } else if (e.scale > this.currentScale) {
      // zoom out
      this.zoomOut(e);
    }

    //lastScale = e.scale;
  };

  pinchOut = () => {
    this.currentScale = 1;
  };

  render() {
    return (
      <div>
        <div
          className="v360-viewer-container"
          ref={(inputEl) => {
            // @ts-ignore
            this.viewerContainerRef = inputEl;
          }}
          id="identifier"
          onWheel={(e: React.WheelEvent<HTMLDivElement>) =>
            this.zoomImage(e as any)
          }
        >
          {!this.state.imagesLoaded ? (
            <div className="v360-viewport">
              <div className="v360-spinner-grow"></div>
              <p
                ref={this.viewPercentageRef}
                className="v360-percentage-text"
              ></p>
            </div>
          ) : (
            ""
          )}

          <div className="v360-viewport-container v360-viewport">
            <canvas
              className="v360-image-container"
              ref={(inputEl) => {
                // @ts-ignore
                this.imageContainerRef = inputEl;
              }}
            ></canvas>
            {this.props.boxShadow ? (
              <div className="v360-product-box-shadow"></div>
            ) : (
              ""
            )}
          </div>

          <abbr title="Fullscreen Toggle">
            <div
              className="v360-fullscreen-toggle text-center"
              onClick={this.toggleFullScreen}
              style={{ cursor: "pointer" }}
            >
              <div
                className={
                  this.props.buttonClass === "dark"
                    ? "v360-fullscreen-toggle-btn text-light"
                    : "v360-fullscreen-toggle-btn text-dark"
                }
              >
                {!this.state.isFullScreen ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                  </svg>
                ) : (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                  </svg>
                )}
              </div>
            </div>
          </abbr>

          {/* Conditionally render toolbar - default to true if not specified */}
          {this.props.showToolbar !== false && (
            <div id="v360-menu-btns" className={this.props.buttonClass}>
              <Button clicked={this.zoomIn} icon="fa fa-search-plus" />
              <Button clicked={this.zoomOut} icon="fa fa-search-minus" />

              {this.state.panmode ? (
                <Button clicked={this.togglePanMode} text="360&deg;" />
              ) : (
                <Button clicked={this.togglePanMode} icon="fa fa-hand-paper" />
              )}

              <Button clicked={this.prev} icon="fa fa-chevron-left" />
              <Button clicked={this.next} icon="fa fa-chevron-right" />
              <Button clicked={this.resetPosition} icon="fa fa-sync" />
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default React360Viewer;
