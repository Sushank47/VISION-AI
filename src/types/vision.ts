export interface NormalizedVertex {
  x: number;
  y: number;
}

export interface BoundingPoly {
  normalizedVertices?: NormalizedVertex[];
  vertices?: { x?: number; y?: number }[];
}

export interface DetectedObject {
  name: string;
  score: number;
  boundingPoly: BoundingPoly;
}

export interface DetectedLabel {
  description: string;
  score: number;
  topicality?: number;
}

export interface FaceEmotion {
  joyLikelihood: string;
  sorrowLikelihood: string;
  angerLikelihood: string;
  surpriseLikelihood: string;
  headwearLikelihood: string;
}

export interface DetectedFace extends FaceEmotion {
  boundingPoly: BoundingPoly;
  detectionConfidence: number;
  landmarkingConfidence?: number;
}

export interface DetectedLogo {
  description: string;
  score: number;
  boundingPoly?: BoundingPoly;
}

export interface DetectedLandmark {
  description: string;
  score: number;
  locations?: {
    latLng: {
      latitude: number;
      longitude: number;
    };
  }[];
}

export interface ColorInfo {
  color: {
    red: number;
    green: number;
    blue: number;
  };
  score: number;
  pixelFraction: number;
  hex: string;
}

export interface SafeSearchAnnotation {
  adult: string;
  spoof: string;
  medical: string;
  violence: string;
  racy: string;
  cyberCrime?: string;
}

export interface FullTextAnnotation {
  text: string;
}

export interface ImagePropertiesAnnotation {
  dominantColors: {
    colors: ColorInfo[];
  };
}

export interface VisionAPIResponse {
  labelAnnotations?: DetectedLabel[];
  textAnnotations?: { description: string }[];
  fullTextAnnotation?: FullTextAnnotation;
  localizedObjectAnnotations?: DetectedObject[];
  faceAnnotations?: DetectedFace[];
  logoAnnotations?: DetectedLogo[];
  landmarkAnnotations?: DetectedLandmark[];
  safeSearchAnnotation?: SafeSearchAnnotation;
  imagePropertiesAnnotation?: ImagePropertiesAnnotation;
  error?: { code: number; message: string };
}

export interface GeminiAnalysis {
  caption: string;
  summary: string;
  altText: string;
  tags: string[];
  confidence: number;
}

export interface AnalysisResult {
  id: string;
  imageUrl: string;
  imageMeta: {
    name: string;
    size: number;
    type: string;
    width?: number;
    height?: number;
    uploadTime: string;
  };
  vision: VisionAPIResponse;
  ai: GeminiAnalysis;
  isMock?: boolean;
}

export interface HistoryItem {
  id: string;
  imageUrl: string;
  imageName: string;
  uploadTime: string;
  caption: string;
  labelsCount: number;
  objectsCount: number;
  textSnippet: string;
  result: AnalysisResult;
}
