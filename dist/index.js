import require$$0, { Component } from 'react';

var jsxRuntime = {exports: {}};

var reactJsxRuntime_production = {};

/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_production;

function requireReactJsxRuntime_production () {
	if (hasRequiredReactJsxRuntime_production) return reactJsxRuntime_production;
	hasRequiredReactJsxRuntime_production = 1;
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
	  var key = null;
	  void 0 !== maybeKey && (key = "" + maybeKey);
	  void 0 !== config.key && (key = "" + config.key);
	  if ("key" in config) {
	    maybeKey = {};
	    for (var propName in config)
	      "key" !== propName && (maybeKey[propName] = config[propName]);
	  } else maybeKey = config;
	  config = maybeKey.ref;
	  return {
	    $$typeof: REACT_ELEMENT_TYPE,
	    type: type,
	    key: key,
	    ref: void 0 !== config ? config : null,
	    props: maybeKey
	  };
	}
	reactJsxRuntime_production.Fragment = REACT_FRAGMENT_TYPE;
	reactJsxRuntime_production.jsx = jsxProd;
	reactJsxRuntime_production.jsxs = jsxProd;
	return reactJsxRuntime_production;
}

var reactJsxRuntime_development = {};

/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_development;

function requireReactJsxRuntime_development () {
	if (hasRequiredReactJsxRuntime_development) return reactJsxRuntime_development;
	hasRequiredReactJsxRuntime_development = 1;
	"production" !== process.env.NODE_ENV &&
	  (function () {
	    function getComponentNameFromType(type) {
	      if (null == type) return null;
	      if ("function" === typeof type)
	        return type.$$typeof === REACT_CLIENT_REFERENCE
	          ? null
	          : type.displayName || type.name || null;
	      if ("string" === typeof type) return type;
	      switch (type) {
	        case REACT_FRAGMENT_TYPE:
	          return "Fragment";
	        case REACT_PROFILER_TYPE:
	          return "Profiler";
	        case REACT_STRICT_MODE_TYPE:
	          return "StrictMode";
	        case REACT_SUSPENSE_TYPE:
	          return "Suspense";
	        case REACT_SUSPENSE_LIST_TYPE:
	          return "SuspenseList";
	        case REACT_ACTIVITY_TYPE:
	          return "Activity";
	      }
	      if ("object" === typeof type)
	        switch (
	          ("number" === typeof type.tag &&
	            console.error(
	              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
	            ),
	          type.$$typeof)
	        ) {
	          case REACT_PORTAL_TYPE:
	            return "Portal";
	          case REACT_CONTEXT_TYPE:
	            return type.displayName || "Context";
	          case REACT_CONSUMER_TYPE:
	            return (type._context.displayName || "Context") + ".Consumer";
	          case REACT_FORWARD_REF_TYPE:
	            var innerType = type.render;
	            type = type.displayName;
	            type ||
	              ((type = innerType.displayName || innerType.name || ""),
	              (type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef"));
	            return type;
	          case REACT_MEMO_TYPE:
	            return (
	              (innerType = type.displayName || null),
	              null !== innerType
	                ? innerType
	                : getComponentNameFromType(type.type) || "Memo"
	            );
	          case REACT_LAZY_TYPE:
	            innerType = type._payload;
	            type = type._init;
	            try {
	              return getComponentNameFromType(type(innerType));
	            } catch (x) {}
	        }
	      return null;
	    }
	    function testStringCoercion(value) {
	      return "" + value;
	    }
	    function checkKeyStringCoercion(value) {
	      try {
	        testStringCoercion(value);
	        var JSCompiler_inline_result = !1;
	      } catch (e) {
	        JSCompiler_inline_result = true;
	      }
	      if (JSCompiler_inline_result) {
	        JSCompiler_inline_result = console;
	        var JSCompiler_temp_const = JSCompiler_inline_result.error;
	        var JSCompiler_inline_result$jscomp$0 =
	          ("function" === typeof Symbol &&
	            Symbol.toStringTag &&
	            value[Symbol.toStringTag]) ||
	          value.constructor.name ||
	          "Object";
	        JSCompiler_temp_const.call(
	          JSCompiler_inline_result,
	          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
	          JSCompiler_inline_result$jscomp$0
	        );
	        return testStringCoercion(value);
	      }
	    }
	    function getTaskName(type) {
	      if (type === REACT_FRAGMENT_TYPE) return "<>";
	      if (
	        "object" === typeof type &&
	        null !== type &&
	        type.$$typeof === REACT_LAZY_TYPE
	      )
	        return "<...>";
	      try {
	        var name = getComponentNameFromType(type);
	        return name ? "<" + name + ">" : "<...>";
	      } catch (x) {
	        return "<...>";
	      }
	    }
	    function getOwner() {
	      var dispatcher = ReactSharedInternals.A;
	      return null === dispatcher ? null : dispatcher.getOwner();
	    }
	    function UnknownOwner() {
	      return Error("react-stack-top-frame");
	    }
	    function hasValidKey(config) {
	      if (hasOwnProperty.call(config, "key")) {
	        var getter = Object.getOwnPropertyDescriptor(config, "key").get;
	        if (getter && getter.isReactWarning) return false;
	      }
	      return void 0 !== config.key;
	    }
	    function defineKeyPropWarningGetter(props, displayName) {
	      function warnAboutAccessingKey() {
	        specialPropKeyWarningShown ||
	          ((specialPropKeyWarningShown = true),
	          console.error(
	            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
	            displayName
	          ));
	      }
	      warnAboutAccessingKey.isReactWarning = true;
	      Object.defineProperty(props, "key", {
	        get: warnAboutAccessingKey,
	        configurable: true
	      });
	    }
	    function elementRefGetterWithDeprecationWarning() {
	      var componentName = getComponentNameFromType(this.type);
	      didWarnAboutElementRef[componentName] ||
	        ((didWarnAboutElementRef[componentName] = true),
	        console.error(
	          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
	        ));
	      componentName = this.props.ref;
	      return void 0 !== componentName ? componentName : null;
	    }
	    function ReactElement(type, key, props, owner, debugStack, debugTask) {
	      var refProp = props.ref;
	      type = {
	        $$typeof: REACT_ELEMENT_TYPE,
	        type: type,
	        key: key,
	        props: props,
	        _owner: owner
	      };
	      null !== (void 0 !== refProp ? refProp : null)
	        ? Object.defineProperty(type, "ref", {
	            enumerable: false,
	            get: elementRefGetterWithDeprecationWarning
	          })
	        : Object.defineProperty(type, "ref", { enumerable: false, value: null });
	      type._store = {};
	      Object.defineProperty(type._store, "validated", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: 0
	      });
	      Object.defineProperty(type, "_debugInfo", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: null
	      });
	      Object.defineProperty(type, "_debugStack", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugStack
	      });
	      Object.defineProperty(type, "_debugTask", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugTask
	      });
	      Object.freeze && (Object.freeze(type.props), Object.freeze(type));
	      return type;
	    }
	    function jsxDEVImpl(
	      type,
	      config,
	      maybeKey,
	      isStaticChildren,
	      debugStack,
	      debugTask
	    ) {
	      var children = config.children;
	      if (void 0 !== children)
	        if (isStaticChildren)
	          if (isArrayImpl(children)) {
	            for (
	              isStaticChildren = 0;
	              isStaticChildren < children.length;
	              isStaticChildren++
	            )
	              validateChildKeys(children[isStaticChildren]);
	            Object.freeze && Object.freeze(children);
	          } else
	            console.error(
	              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
	            );
	        else validateChildKeys(children);
	      if (hasOwnProperty.call(config, "key")) {
	        children = getComponentNameFromType(type);
	        var keys = Object.keys(config).filter(function (k) {
	          return "key" !== k;
	        });
	        isStaticChildren =
	          0 < keys.length
	            ? "{key: someKey, " + keys.join(": ..., ") + ": ...}"
	            : "{key: someKey}";
	        didWarnAboutKeySpread[children + isStaticChildren] ||
	          ((keys =
	            0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}"),
	          console.error(
	            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
	            isStaticChildren,
	            children,
	            keys,
	            children
	          ),
	          (didWarnAboutKeySpread[children + isStaticChildren] = true));
	      }
	      children = null;
	      void 0 !== maybeKey &&
	        (checkKeyStringCoercion(maybeKey), (children = "" + maybeKey));
	      hasValidKey(config) &&
	        (checkKeyStringCoercion(config.key), (children = "" + config.key));
	      if ("key" in config) {
	        maybeKey = {};
	        for (var propName in config)
	          "key" !== propName && (maybeKey[propName] = config[propName]);
	      } else maybeKey = config;
	      children &&
	        defineKeyPropWarningGetter(
	          maybeKey,
	          "function" === typeof type
	            ? type.displayName || type.name || "Unknown"
	            : type
	        );
	      return ReactElement(
	        type,
	        children,
	        maybeKey,
	        getOwner(),
	        debugStack,
	        debugTask
	      );
	    }
	    function validateChildKeys(node) {
	      isValidElement(node)
	        ? node._store && (node._store.validated = 1)
	        : "object" === typeof node &&
	          null !== node &&
	          node.$$typeof === REACT_LAZY_TYPE &&
	          ("fulfilled" === node._payload.status
	            ? isValidElement(node._payload.value) &&
	              node._payload.value._store &&
	              (node._payload.value._store.validated = 1)
	            : node._store && (node._store.validated = 1));
	    }
	    function isValidElement(object) {
	      return (
	        "object" === typeof object &&
	        null !== object &&
	        object.$$typeof === REACT_ELEMENT_TYPE
	      );
	    }
	    var React = require$$0,
	      REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	      REACT_PORTAL_TYPE = Symbol.for("react.portal"),
	      REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"),
	      REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"),
	      REACT_PROFILER_TYPE = Symbol.for("react.profiler"),
	      REACT_CONSUMER_TYPE = Symbol.for("react.consumer"),
	      REACT_CONTEXT_TYPE = Symbol.for("react.context"),
	      REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"),
	      REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"),
	      REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"),
	      REACT_MEMO_TYPE = Symbol.for("react.memo"),
	      REACT_LAZY_TYPE = Symbol.for("react.lazy"),
	      REACT_ACTIVITY_TYPE = Symbol.for("react.activity"),
	      REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"),
	      ReactSharedInternals =
	        React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
	      hasOwnProperty = Object.prototype.hasOwnProperty,
	      isArrayImpl = Array.isArray,
	      createTask = console.createTask
	        ? console.createTask
	        : function () {
	            return null;
	          };
	    React = {
	      react_stack_bottom_frame: function (callStackForError) {
	        return callStackForError();
	      }
	    };
	    var specialPropKeyWarningShown;
	    var didWarnAboutElementRef = {};
	    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(
	      React,
	      UnknownOwner
	    )();
	    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
	    var didWarnAboutKeySpread = {};
	    reactJsxRuntime_development.Fragment = REACT_FRAGMENT_TYPE;
	    reactJsxRuntime_development.jsx = function (type, config, maybeKey) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        false,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	    reactJsxRuntime_development.jsxs = function (type, config, maybeKey) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        true,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	  })();
	return reactJsxRuntime_development;
}

var hasRequiredJsxRuntime;

function requireJsxRuntime () {
	if (hasRequiredJsxRuntime) return jsxRuntime.exports;
	hasRequiredJsxRuntime = 1;

	if (process.env.NODE_ENV === 'production') {
	  jsxRuntime.exports = requireReactJsxRuntime_production();
	} else {
	  jsxRuntime.exports = requireReactJsxRuntime_development();
	}
	return jsxRuntime.exports;
}

var jsxRuntimeExports = requireJsxRuntime();

const Button = (props) => {
    return (jsxRuntimeExports.jsxs("div", { className: "v360-menu-btns", onClick: props.clicked, children: [jsxRuntimeExports.jsx("i", { className: props.icon }), props.text] }));
};

function styleInject(css, ref) {
  if ( ref === void 0 ) ref = {};
  var insertAt = ref.insertAt;

  if (typeof document === 'undefined') { return; }

  var head = document.head || document.getElementsByTagName('head')[0];
  var style = document.createElement('style');
  style.type = 'text/css';

  if (insertAt === 'top') {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }

  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

var css_248z = "/* \n    Document   : style.css\n    Created on : Dec 26, 2019\n    Author     : Rajeev R. Gade\n    Description: Stylesheet for 360 viewer\n*/\nbody,\nhtml {\n    width: 100%;\n    height: 100%;\n    margin: 0;\n    font-family: sans-serif;\n}\n\nroot {\n    display: block;\n}\n\n.v360-main {\n    width: 100%;\n    height: 100%;\n    max-width: 1024px;\n    margin: 20px auto;\n    position: relative;\n    display: flex;\n    flex-direction: column;\n    justify-content: flex-start;\n    align-items: stretch;\n    align-content: stretch;\n}\n\n/* HEADER */\n\n.v360-header {\n    /* width: calc(100% - 20px); */\n    background-color: #000;\n    padding: 10px;\n    color: #FFFFFF;\n    font-size: 1.5em;\n    text-align: center;\n    font-weight: bold;\n    /* text-shadow: 1px 1px #000000; */\n    flex: 0 1 auto;\n}\n\n/* VIEWER */\n\n#productInsert {\n    background-color: #FFF;\n    width: 100%;\n    height: calc(100vh - 184px);\n    max-height: 768px;\n    position: relative;\n    overflow: hidden;\n}\n\n.v360-fullscreen #productInsert {\n    height: 100vh;\n    max-height: none;\n}\n\n#viewport-wrapper {\n    width: 100%;\n    height: calc(100% - 10px);\n    margin: 5px auto;\n    position: absolute;\n    left: 0;\n    transition: width 0.3s ease;\n}\n.v360-viewport {\n    background-color: #FFF;\n    width: 100%;\n    height: 100%;\n    overflow: hidden;\n    /* position: absolute; */\n    left: 0;\n    /* transition: width 0.3s ease; */\n    display: flex;\n    justify-content: center;\n    align-items: center;\n}\n\n#viewport-wrapper.wide {\n    width: 100%;\n}\n\n.v360-viewport iframe {\n    width: 100%;\n    height: 100%;\n    position: relative;\n    /* left: 50%;\n    -webkit-transform: translateX(-50%) translateY(0);\n    -ms-transform: translateX(-50%) translateY(0);\n    transform: translateX(-50%) translateY(0);\n    transform-origin: center center; */\n}\n\n.v360-viewport img {\n    position: relative;\n}\n\n\n/* FULLSCREEN & MENU TOGGLE BUTTONS */\n\n.v360-fullscreen-toggle{\n    width: 30px;\n    height: 30px;\n    margin: 15px;\n    position: absolute;\n    /* color: #999;\n    fill: #999; */\n    float: right;\n    cursor: pointer;\n    top: 0;\n    right: 0;\n    z-index: 150;\n}\n\n.v360-fullscreen-toggle:hover {\n    fill: #000;\n}\n/* \n.v360-fullscreen-toggle div:last-child {\n    display: none;\n} */\n\n.v360-fullscreen {\n    z-index: 9999;\n    width: 100%;\n    max-width: none;\n    height: 100%;\n    margin: 0;\n    padding: 0;\n    position: fixed;\n    top: 0;\n    left: 0;\n}\n\n.v360-fullscreen .v360-header,\n.v360-fullscreen #v360-menu-btns {\n    border-radius: 0;\n}\n\n.v360-fullscreen productInsert {\n    height: calc(100vh - 95px);\n    max-height: none;\n}\n\n.ui-accordion-header {\n    background-color: #B0BEC5;\n    outline: none;\n    line-height: 1.5em;\n    transition: all 0.3s ease;\n}\n\n.ui-accordion-header:hover,\n.ui-accordion-header.ui-state-active {\n    background-color: #607D8B;\n    color: #FFF;\n}\n\n/* MENU BUTTONS */\n\n#v360-menu-btns {\n    width: 100%;\n    padding: 5px 0;\n    text-align: center;\n    /* position: absolute; */\n    bottom: 0;\n    display: flex;\n    justify-content: center;\n    z-index: 150;\n}\n\n.light{\n    background-color: #fff !important;\n}\n\n.dark{\n    background-color: #000 !important;\n}\n\n.v360-menu-btns {\n    /* background-color: #999; */\n    width: auto;\n    min-height: 20px;\n    margin: 5px 5px;\n    padding: 5px 10px;\n    border-radius: 5px;\n    outline: none;\n    font-size: 1.3em;\n    text-align: center;\n    line-height: 1em;\n    cursor: pointer;\n    user-select: none;\n    position: relative;\n    display: inline-block;\n    opacity: 1;\n}\n/* \n.v360-btn-active{\n    background-color: #000;\n} */\n\n.light .v360-menu-btns {\n    color: #000;\n}\n\n.dark .v360-menu-btns {\n    color: #fff;\n}\n  \n/* .light .v360-btn-active{\n    color: #fff;\n} */\n\n.light .v360-menu-btns:hover {\n    color: #fff;\n    background-color: #000;\n}\n\n.dark .v360-menu-btns:hover {\n    color: #000;\n    background-color: #fff;\n}\n\n.v360-main {\n    filter: alpha(opacity=50);\n    /* opacity: 0.5; */\n    cursor: default;\n    /* pointer-events: none; */\n}\n\n#v360-image-container {\n    width: 100%;\n    height: 100%;\n    background-repeat: no-repeat;\n    background-position: center;\n    background-size: contain;\n    position: relative;\n}\n\n.v360-image-container {\n    width: 100%;\n    height: 100%;\n    background-repeat: no-repeat;\n    background-position: center;\n    background-size: contain;\n    position: relative;\n}\n\n.v360-product-box-shadow{\n    position: absolute;\n    /* z-index: 99; */\n    top: 0px;\n    left: 0px;\n    right: 0px;\n    bottom: 0px;\n    box-shadow: rgb(34, 34, 34) 0px 0px 100px inset;\n}\n\n.v360-fullscreen-toggle-btn i{\n    /* background-color: #fff; */\n    font-size: 20px;\n}\n.v360-spinner-grow{\n    display: inline-block;\n    width: 2rem;\n    height: 2rem;\n    vertical-align: text-bottom;\n    background-color: rgb(33, 37, 41);\n    border-radius: 50%;\n    opacity: 0;\n    -webkit-animation: spinner-grow .75s linear infinite;\n    animation: spinner-grow .75s linear infinite;\n}\n.v360-percentage-description{\n    margin-left: 2rem;\n}\n\n\n/* Tooltip */\n\n.tooltip {\n    position: relative;\n    display: inline-block;\n  }\n  \n  .tooltip .tooltiptext {\n    visibility: hidden;\n    width: 120px;\n    background-color: #555;\n    color: #fff;\n    text-align: center;\n    border-radius: 6px;\n    padding: 5px 0;\n    position: absolute;\n    z-index: 1;\n    bottom: 125%;\n    left: 50%;\n    margin-left: -60px;\n    opacity: 0;\n    transition: opacity 0.3s;\n  }\n  \n  .tooltip .tooltiptext::after {\n    content: \"\";\n    position: absolute;\n    top: 100%;\n    left: 50%;\n    margin-left: -5px;\n    border-width: 5px;\n    border-style: solid;\n    border-color: #555 transparent transparent transparent;\n  }\n  \n  .tooltip:hover .tooltiptext {\n    visibility: visible;\n    opacity: 1;\n  }\n  \n  .tooltip{\n    opacity: 1 !important;\n  }\n\n  /* .hotspot-button{\n      position: absolute;\n  } */";
styleInject(css_248z);

class React360Viewer extends Component {
    constructor(props) {
        super(props);
        Object.defineProperty(this, "viewPercentageRef", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "viewPortElementRef", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "canvas", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "ctx", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "isMobile", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "imageData", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "images", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "loadedImages", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "viewerPercentage", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "currentImage", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "currentLeftPosition", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "currentTopPosition", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "currentCanvasImage", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "centerX", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "centerY", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "movementStart", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "movement", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "speedFactor", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "activeImage", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "stopAtEdges", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "dragStart", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "viewerContainerRef", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "imageContainerRef", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "dragging", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "currentScale", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "lastTouchDistance", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "startDragging", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                document.body.style.cursor = "grabbing";
                document.body.style.userSelect = "none";
                document.body.style.userSelect = "none";
                document.body.style.userSelect = "none";
                //@ts-ignore
                document.body.style.mozUserSelect = "none";
                this.setLastPositions(evt);
                this.dragStart = this.ctx.transformedPoint(this.state.lastX, this.state.lastY);
            }
        });
        Object.defineProperty(this, "doDragging", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                this.setLastPositions(evt);
                if (this.dragStart) {
                    let pt = this.ctx.transformedPoint(this.state.lastX, this.state.lastY);
                    this.ctx.translate(pt.x - this.dragStart.x, pt.y - this.dragStart.y);
                    //redraw();
                    this.redraw();
                }
            }
        });
        Object.defineProperty(this, "stopDragging", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                this.dragging = false;
                this.dragStart = null;
            }
        });
        Object.defineProperty(this, "prev", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (e) => {
                //console.log(this.currentLeftPosition)
                /* this.setState({
                        currentLeftPosition: 10
                    }) */
                //this.currentLeftPosition = 10
                this.props.spinReverse ? this.turnRight() : this.turnLeft();
            }
        });
        Object.defineProperty(this, "next", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (e) => {
                this.props.spinReverse ? this.turnLeft() : this.turnRight();
            }
        });
        Object.defineProperty(this, "resetPosition", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: () => {
                this.currentScale = 1;
                this.activeImage = 1;
                this.setImage(true);
            }
        });
        Object.defineProperty(this, "zoomImage", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                this.setState({
                    lastX: evt.offsetX || evt.pageX - this.canvas.offsetLeft,
                    lastY: evt.offsetY || evt.pageY - this.canvas.offsetTop,
                });
                var delta = evt.wheelDelta
                    ? evt.wheelDelta / 40
                    : evt.deltaY
                        ? -evt.deltaY
                        : 0;
                if (delta)
                    this.zoom(delta);
                //return evt.preventDefault() && false;
            }
        });
        Object.defineProperty(this, "zoomIn", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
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
            }
        });
        Object.defineProperty(this, "zoomOut", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                if (evt) {
                    evt.preventDefault();
                    evt.stopPropagation();
                }
                this.setState({
                    lastX: this.centerX,
                    lastY: this.centerY,
                });
                this.zoom(-2);
            }
        });
        Object.defineProperty(this, "startMoving", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                this.movement = true;
                this.movementStart = evt.pageX;
                this.viewPortElementRef.style.cursor = "grabbing";
            }
        });
        Object.defineProperty(this, "doMoving", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                if (this.movement) {
                    this.onMove(evt.clientX);
                }
            }
        });
        Object.defineProperty(this, "stopMoving", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                this.movement = false;
                this.movementStart = 0;
                this.viewPortElementRef.style.cursor = "grab";
            }
        });
        Object.defineProperty(this, "touchStart", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                if (evt.touches.length === 1) {
                    this.movementStart = evt.touches[0].clientX;
                }
                else if (evt.touches.length === 2) {
                    // Pinch started
                    const dist = this.getTouchDistance(evt.touches);
                    this.setState({ lastTouchDistance: dist });
                }
            }
        });
        Object.defineProperty(this, "touchMove", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (evt) => {
                if (evt.touches.length === 1) {
                    this.onMove(evt.touches[0].clientX);
                }
                else if (evt.touches.length === 2 && this.state.lastTouchDistance) {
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
                        }
                        else {
                            this.zoomOut();
                        }
                        this.setState({ lastTouchDistance: dist });
                    }
                }
            }
        });
        Object.defineProperty(this, "touchEnd", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: () => {
                this.movementStart = 0;
                this.setState({ lastTouchDistance: null });
                this.pinchOut();
            }
        });
        Object.defineProperty(this, "play", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (e) => {
                this.setState({
                    loopTimeoutId: window.setInterval(() => this.loopImages(), this.state.dragSpeed),
                });
            }
        });
        Object.defineProperty(this, "togglePlay", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (e) => {
                this.setState({ playing: !this.state.playing });
            }
        });
        Object.defineProperty(this, "togglePanMode", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (e) => {
                this.setState({ panmode: !this.state.panmode });
            }
        });
        Object.defineProperty(this, "toggleFullScreen", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (e) => {
                this.setState({ isFullScreen: !this.state.isFullScreen });
            }
        });
        Object.defineProperty(this, "handlePinch", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (e) => {
                if (e.scale < this.currentScale) {
                    // zoom in
                    this.zoomIn(e);
                }
                else if (e.scale > this.currentScale) {
                    // zoom out
                    this.zoomOut(e);
                }
                //lastScale = e.scale;
            }
        });
        Object.defineProperty(this, "pinchOut", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: () => {
                this.currentScale = 1;
            }
        });
        this.viewPercentageRef = require$$0.createRef();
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
        };
    }
    componentDidMount() {
        this.disableZoomin();
        this.viewerPercentage = this.viewPercentageRef.current;
        if (this.viewerContainerRef) {
            this.viewPortElementRef = this.viewerContainerRef.getElementsByClassName("v360-viewport-container")[0];
        }
        this.fetchData();
    }
    fetchData() {
        for (let i = 1; i <= this.props.amount; i++) {
            const imageIndex = this.props.paddingIndex ? this.lpad(i, "0", 2) : i;
            const fileName = this.props.fileName.replace("{index}", imageIndex.toString());
            const filePath = `${this.props.imagePath}/${fileName}`;
            this.imageData.push(filePath);
        }
        this.preloadImages();
    }
    lpad(str, padString, length) {
        let strString = str.toString();
        while (strString.length < length)
            strString = padString + strString;
        return strString;
    }
    preloadImages() {
        if (this.imageData.length) {
            try {
                //this.props.amount = this.imageData.length;
                this.imageData.forEach((src) => {
                    this.addImage(src);
                });
            }
            catch (error) {
                console.error(`Something went wrong while loading images: ${error.message}`);
            }
        }
        else {
            console.log("No Images Found");
        }
    }
    addImage(resultSrc) {
        const image = new Image();
        image.src = resultSrc;
        //image.crossOrigin='anonymous'
        image.onload = this.onImageLoad.bind(this);
        image.onerror = this.onImageLoad.bind(this);
        this.images.push(image);
    }
    onImageLoad(event) {
        const percentage = Math.round((this.loadedImages / this.props.amount) * 100);
        this.loadedImages += 1;
        this.updatePercentageInLoader(percentage);
        if (this.loadedImages === this.props.amount) {
            this.onAllImagesLoaded(event);
        }
        else if (this.loadedImages === 1) {
            //this.onFirstImageLoaded(event);
            console.log("load first image");
        }
    }
    updatePercentageInLoader(percentage) {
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
    onAllImagesLoaded(e) {
        this.setState({ imagesLoaded: true });
        this.initData();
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
        }
        else {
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
        this.viewPortElementRef.removeEventListener("touchstart", this.startDragging);
        this.viewPortElementRef.removeEventListener("touchmove", this.doDragging);
        this.viewPortElementRef.addEventListener("touchend", this.touchEnd);
        this.viewPortElementRef.addEventListener("touchstart", this.touchStart);
        this.viewPortElementRef.addEventListener("touchmove", this.touchMove);
        this.viewPortElementRef.removeEventListener("mouseup", this.stopDragging);
        this.viewPortElementRef.removeEventListener("mousedown", this.startDragging);
        this.viewPortElementRef.removeEventListener("mousemove", this.doDragging);
        this.viewPortElementRef.addEventListener("mouseup", this.stopMoving);
        this.viewPortElementRef.addEventListener("mousedown", this.startMoving);
        this.viewPortElementRef.addEventListener("mousemove", this.doMoving);
    }
    setLastPositions(evt) {
        if (this.isMobile) {
            this.setState({
                lastX: evt.touches[0].offsetX ||
                    evt.touches[0].pageX - this.canvas.offsetLeft,
                lastY: evt.touches[0].offsetY ||
                    evt.touches[0].pageY - this.canvas.offsetTop,
            });
        }
        else {
            this.setState({
                lastX: evt.offsetX || evt.pageX - this.canvas.offsetLeft,
                lastY: evt.offsetY || evt.pageY - this.canvas.offsetTop,
            });
        }
    }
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
            this.currentCanvasImage.src = this.currentImage;
            this.currentCanvasImage.onload = () => {
                let viewportElement = this.viewPortElementRef.getBoundingClientRect();
                this.canvas.width = this.state.isFullScreen
                    ? viewportElement.width
                    : this.currentCanvasImage.width;
                this.canvas.height = this.state.isFullScreen
                    ? viewportElement.height
                    : this.currentCanvasImage.height;
                this.trackTransforms(this.ctx);
                this.redraw();
            };
            this.currentCanvasImage.onerror = () => {
                console.log("cannot load this image");
            };
        }
        else {
            this.currentCanvasImage = this.images[0];
            let viewportElement = this.viewPortElementRef.getBoundingClientRect();
            this.canvas.width = this.state.isFullScreen
                ? viewportElement.width
                : this.currentCanvasImage.width;
            this.canvas.height = this.state.isFullScreen
                ? viewportElement.height
                : this.currentCanvasImage.height;
            this.trackTransforms(this.ctx);
            this.redraw();
        }
    }
    redraw() {
        try {
            if (!this.ctx || !this.canvas || !this.currentCanvasImage)
                return;
            let p1 = this.ctx.transformedPoint(0, 0);
            let p2 = this.ctx.transformedPoint(this.canvas.width, this.canvas.height);
            let hRatio = this.canvas.width / this.currentCanvasImage.width;
            let vRatio = this.canvas.height / this.currentCanvasImage.height;
            let ratio = Math.min(hRatio, vRatio);
            let centerShift_x = (this.canvas.width - this.currentCanvasImage.width * ratio) / 2;
            let centerShift_y = (this.canvas.height - this.currentCanvasImage.height * ratio) / 2;
            this.ctx.clearRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
            this.centerX = (this.currentCanvasImage.width * ratio) / 2;
            this.centerY = (this.currentCanvasImage.height * ratio) / 2;
            //center image
            this.ctx.drawImage(this.currentCanvasImage, this.currentLeftPosition, this.currentTopPosition, this.currentCanvasImage.width, this.currentCanvasImage.height, centerShift_x, centerShift_y, this.currentCanvasImage.width * ratio, this.currentCanvasImage.height * ratio);
            //this.addHotspots()
        }
        catch (e) {
            this.trackTransforms(this.ctx);
        }
    }
    trackTransforms(ctx) {
        return new Promise((resolve) => {
            var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            var xform = svg.createSVGMatrix();
            this.ctx.getTransform = function () {
                return xform;
            };
            var savedTransforms = [];
            var save = ctx.save;
            this.ctx.save = () => {
                savedTransforms.push(xform.translate(0, 0));
                return save.call(this.ctx);
            };
            var restore = ctx.restore;
            this.ctx.restore = () => {
                xform = savedTransforms.pop();
                if (this.ctx)
                    return restore.call(this.ctx);
            };
            var scale = this.ctx.scale;
            this.ctx.scale = (sx, sy) => {
                xform = xform.scaleNonUniform(sx, sy);
                return scale.call(this.ctx, sx, sy);
            };
            var rotate = this.ctx.rotate;
            this.ctx.rotate = (radians) => {
                xform = xform.rotate((radians * 180) / Math.PI);
                return rotate.call(this.ctx, radians);
            };
            var translate = this.ctx.translate;
            this.ctx.translate = (dx, dy) => {
                xform = xform.translate(dx, dy);
                return translate.call(this.ctx, dx, dy);
            };
            var transform = this.ctx.transform;
            this.ctx.transform = (a, b, c, d, e, f) => {
                var m2 = svg.createSVGMatrix();
                m2.a = a;
                m2.b = b;
                m2.c = c;
                m2.d = d;
                m2.e = e;
                m2.f = f;
                xform = xform.multiply(m2);
                return transform.call(this.ctx, a, b, c, d, e, f);
            };
            var setTransform = this.ctx.setTransform;
            this.ctx.setTransform = (a, b, c, d, e, f) => {
                xform.a = a;
                xform.b = b;
                xform.c = c;
                xform.d = d;
                xform.e = e;
                xform.f = f;
                return setTransform.call(this.ctx, a, b, c, d, e, f);
            };
            var pt = svg.createSVGPoint();
            this.ctx.transformedPoint = (x, y) => {
                pt.x = x;
                pt.y = y;
                return pt.matrixTransform(xform.inverse());
            };
            resolve(this.ctx);
        });
    }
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
            }
            else {
                this.activeImage += itemsSkipped;
            }
        }
        else {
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
            }
            else {
                this.activeImage -= itemsSkipped;
            }
        }
        else {
            if (this.activeImage - itemsSkipped < 1) {
                this.activeImage =
                    this.props.amount + (this.activeImage - itemsSkipped);
            }
            else {
                this.activeImage -= itemsSkipped;
            }
        }
        this.update();
    }
    update() {
        const image = this.images[this.activeImage - 1];
        this.currentCanvasImage = image;
        this.redraw();
    }
    zoom(clicks) {
        //console.log(this.lastX + ' - ' + this.lastY)
        let factor = Math.pow(1.01, clicks);
        //console.log(factor)
        if (factor > 1) {
            this.currentScale += factor;
        }
        else {
            if (this.currentScale - factor > 1)
                this.currentScale -= factor;
            else
                this.currentScale = 1;
        }
        if (this.currentScale > 1) {
            // @ts-ignore
            let pt = this.ctx.transformedPoint(this.state.lastX, this.state.lastY);
            this.ctx.translate(pt.x, pt.y);
            //console.log(this.currentScale)
            this.ctx.scale(factor, factor);
            this.ctx.translate(-pt.x, -pt.y);
            this.redraw();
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
    onMove(pageX) {
        if (pageX - this.movementStart >= this.speedFactor) {
            let itemsSkippedRight = Math.floor((pageX - this.movementStart) / this.speedFactor) || 1;
            this.movementStart = pageX;
            if (this.props.spinReverse) {
                this.moveActiveIndexDown(itemsSkippedRight);
            }
            else {
                this.moveActiveIndexUp(itemsSkippedRight);
            }
            this.redraw();
        }
        else if (this.movementStart - pageX >= this.speedFactor) {
            let itemsSkippedLeft = Math.floor((this.movementStart - pageX) / this.speedFactor) || 1;
            this.movementStart = pageX;
            if (this.props.spinReverse) {
                this.moveActiveIndexUp(itemsSkippedLeft);
            }
            else {
                this.moveActiveIndexDown(itemsSkippedLeft);
            }
            this.redraw();
        }
    }
    getTouchDistance(touches) {
        const touch1 = touches[0];
        const touch2 = touches[1];
        return Math.sqrt(Math.pow(touch1.clientX - touch2.clientX, 2) +
            Math.pow(touch1.clientY - touch2.clientY, 2));
    }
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
            }
            else {
                this.setState({ currentLoop: this.state.currentLoop + 1 });
                this.next();
            }
        }
        else {
            this.next();
        }
    }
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
            }
            else {
                this.play();
            }
        }
        if (this.state.isFullScreen !== prevState.isFullScreen) {
            if (!this.state.isFullScreen) {
                //exit full screen
                this.viewerContainerRef.classList.remove("v360-main");
                this.viewerContainerRef.classList.remove("v360-fullscreen");
            }
            else {
                //enter full screen
                this.viewerContainerRef.classList.add("v360-main");
                this.viewerContainerRef.classList.add("v360-fullscreen");
            }
            this.setImage();
        }
    }
    render() {
        return (jsxRuntimeExports.jsx("div", { children: jsxRuntimeExports.jsxs("div", { className: "v360-viewer-container", ref: (inputEl) => {
                    // @ts-ignore
                    this.viewerContainerRef = inputEl;
                }, id: "identifier", onWheel: (e) => this.zoomImage(e), children: [!this.state.imagesLoaded ? (jsxRuntimeExports.jsxs("div", { className: "v360-viewport", children: [jsxRuntimeExports.jsx("div", { className: "v360-spinner-grow" }), jsxRuntimeExports.jsx("p", { ref: this.viewPercentageRef, className: "v360-percentage-text" })] })) : (""), jsxRuntimeExports.jsxs("div", { className: "v360-viewport-container v360-viewport", children: [jsxRuntimeExports.jsx("canvas", { className: "v360-image-container", ref: (inputEl) => {
                                    // @ts-ignore
                                    this.imageContainerRef = inputEl;
                                } }), this.props.boxShadow ? (jsxRuntimeExports.jsx("div", { className: "v360-product-box-shadow" })) : ("")] }), jsxRuntimeExports.jsx("abbr", { title: "Fullscreen Toggle", children: jsxRuntimeExports.jsx("div", { className: "v360-fullscreen-toggle text-center", onClick: this.toggleFullScreen, children: jsxRuntimeExports.jsx("div", { className: this.props.buttonClass === "dark"
                                    ? "v360-fullscreen-toggle-btn text-light"
                                    : "v360-fullscreen-toggle-btn text-dark", children: jsxRuntimeExports.jsx("i", { className: !this.state.isFullScreen
                                        ? "fas fa-expand text-lg"
                                        : "fas fa-compress text-lg" }) }) }) }), jsxRuntimeExports.jsx("div", { id: "v360-menu-btns", className: this.props.buttonClass, children: jsxRuntimeExports.jsxs("div", { className: "v360-navigate-btns", children: [jsxRuntimeExports.jsx(Button, { clicked: this.togglePlay, icon: this.state.playing ? "fa fa-pause" : "fa fa-play" }), jsxRuntimeExports.jsx(Button, { clicked: this.zoomIn, icon: "fa fa-search-plus" }), jsxRuntimeExports.jsx(Button, { clicked: this.zoomOut, icon: "fa fa-search-minus" }), this.state.panmode ? (jsxRuntimeExports.jsx(Button, { clicked: this.togglePanMode, text: "360\u00B0" })) : (jsxRuntimeExports.jsx(Button, { clicked: this.togglePanMode, icon: "fa fa-hand-paper" })), jsxRuntimeExports.jsx(Button, { clicked: this.prev, icon: "fa fa-chevron-left" }), jsxRuntimeExports.jsx(Button, { clicked: this.next, icon: "fa fa-chevron-right" }), jsxRuntimeExports.jsx(Button, { clicked: this.resetPosition, icon: "fa fa-sync" })] }) })] }) }));
    }
}

export { React360Viewer as default };
