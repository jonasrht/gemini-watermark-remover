/**
 * TypeScript declarations for gemini-watermark-remover
 */

export interface WatermarkConfig {
  logoSize: number;
  marginRight: number;
  marginBottom: number;
}

export interface WatermarkPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WatermarkInfo {
  size: number;
  position: WatermarkPosition;
  config: WatermarkConfig;
}

/**
 * Detect watermark configuration based on image size
 */
export function detectWatermarkConfig(
  imageWidth: number,
  imageHeight: number
): WatermarkConfig;

/**
 * Calculate watermark position in image based on image size and watermark configuration
 */
export function calculateWatermarkPosition(
  imageWidth: number,
  imageHeight: number,
  config: WatermarkConfig
): WatermarkPosition;

/**
 * Calculate alpha map from background captured image
 */
export function calculateAlphaMap(bgCaptureImageData: ImageData): Float32Array;

/**
 * Remove watermark using reverse alpha blending
 */
export function removeWatermark(
  imageData: ImageData,
  alphaMap: Float32Array,
  position: WatermarkPosition
): void;

/**
 * Watermark engine class for removing Gemini watermarks
 */
export class WatermarkEngine {
  /**
   * Create a new WatermarkEngine instance (browser environment)
   */
  static create(): Promise<WatermarkEngine>;

  /**
   * Get alpha map for a specific watermark size
   */
  getAlphaMap(size: 48 | 96): Promise<Float32Array>;

  /**
   * Remove watermark from an image element
   */
  removeWatermarkFromImage(
    image: HTMLImageElement | HTMLCanvasElement
  ): Promise<HTMLCanvasElement>;

  /**
   * Remove watermark from an image URL
   */
  removeWatermarkFromUrl(url: string): Promise<HTMLCanvasElement>;

  /**
   * Load an image from URL
   */
  loadImage(url: string): Promise<HTMLImageElement>;

  /**
   * Get watermark information for display
   */
  getWatermarkInfo(imageWidth: number, imageHeight: number): WatermarkInfo;
}
