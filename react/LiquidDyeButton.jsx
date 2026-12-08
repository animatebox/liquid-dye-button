"use client";

/**
 * AnimateBox.dev — Liquid Dye Button (React)
 * https://animatebox.dev
 *
 * Thin client wrapper around createLiquidDyeButton. Mount on a sized
 * container; the factory builds the WebGL stage + hit target inside.
 * © AnimateBox.dev — free / licensed use per product terms.
 */

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { createLiquidDyeButton } from "./liquid-dye-button.js";
import "./LiquidDyeButton.css";

const DEFAULT_FONT = { fontFamily: "DM Sans", fontWeight: 600 };
const DEFAULT_COLORS = {
  mode: "gradient",
  dye: "#f3f1ec",
  dyes: ["#f3f1ec", "#c8c8c8", "#8a8a8a", "#e8e8e8"],
  base: "#d4d4d4",
};
const DEFAULT_PLACEMENT = { x: 0, y: 0, angle: 0, tilt: 0 };
const DEFAULT_RESPONSE = {
  reach: 0,
  pour: 5,
  stir: 5,
  swirl: 5,
  ripple: 5,
  wobble: 5,
  dent: 5,
  letters: 5,
  press: 5,
};
const DEFAULT_ADVANCED = {
  depth: 64,
  gloss: 100,
  refraction: 100,
  gradientSpan: 1.6,
  detail: 100,
  waveSpeed: 2.2,
  vignette: 4,
};
const DEFAULT_REFLECTION = { intensity: 100, distance: 18, blur: 15 };

/**
 * @typedef {object} LiquidDyeButtonHandle
 * @property {() => void} press
 * @property {(next: object) => void} setOptions
 */

/**
 * @typedef {object} LiquidDyeButtonProps
 * @property {string} [label]
 * @property {string} [link]
 * @property {string} [background]
 * @property {string} [textColor]
 * @property {number} [buttonWidth]
 * @property {number} [buttonHeight]
 * @property {number} [radius]
 * @property {number} [fade]
 * @property {object} [font]
 * @property {object} [colors]
 * @property {object} [placement]
 * @property {object} [response]
 * @property {object} [advanced]
 * @property {object} [reflection]
 * @property {(() => void) | null} [onClick]
 * @property {string} [className]
 * @property {import("react").CSSProperties} [style]
 */

/**
 * @type {import("react").ForwardRefExoticComponent<
 *   LiquidDyeButtonProps & import("react").RefAttributes<LiquidDyeButtonHandle>
 * >}
 */
export const LiquidDyeButton = forwardRef(function LiquidDyeButton(
  {
    label = "HOVER ME",
    link = "",
    background = "#0b0b0c",
    textColor = "#0b0b0c",
    buttonWidth = 500,
    buttonHeight = 160,
    radius = 120,
    fade = 3,
    font = DEFAULT_FONT,
    colors = DEFAULT_COLORS,
    placement = DEFAULT_PLACEMENT,
    response = DEFAULT_RESPONSE,
    advanced = DEFAULT_ADVANCED,
    reflection = DEFAULT_REFLECTION,
    onClick = null,
    className = "",
    style,
  },
  ref
) {
  const hostRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const apiRef = useRef(/** @type {ReturnType<typeof createLiquidDyeButton> | null} */ (null));
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  const fontKey = JSON.stringify(font);
  const colorsKey = JSON.stringify(colors);
  const placementKey = JSON.stringify(placement);
  const responseKey = JSON.stringify(response);
  const advancedKey = JSON.stringify(advanced);
  const reflectionKey = JSON.stringify(reflection);

  useImperativeHandle(ref, () => ({
    press() {
      apiRef.current?.press();
    },
    setOptions(next) {
      apiRef.current?.setOptions(next);
    },
  }));

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const instance = createLiquidDyeButton(host, {
      label,
      link,
      background,
      textColor,
      buttonWidth,
      buttonHeight,
      radius,
      fade,
      font,
      colors,
      placement,
      response,
      advanced,
      reflection,
      onClick: () => onClickRef.current?.(),
    });

    apiRef.current = instance;

    return () => {
      instance.destroy();
      apiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- object props keyed via JSON
  }, [
    label,
    link,
    background,
    textColor,
    buttonWidth,
    buttonHeight,
    radius,
    fade,
    fontKey,
    colorsKey,
    placementKey,
    responseKey,
    advancedKey,
    reflectionKey,
  ]);

  return (
    <div
      ref={hostRef}
      className={`ab-liquid-dye-button-host ${className}`.trim()}
      style={{
        width: "100%",
        height: "100%",
        minHeight: 240,
        ...style,
      }}
      data-animatebox="liquid-dye-button"
      data-ab-brand="AnimateBox.dev"
    />
  );
});

export default LiquidDyeButton;
