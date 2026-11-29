import mapLayoutData from "../data/map-layout.json";

type Point = [number, number];
type LandmarkName = "readingTree" | "readingBlossom" | "readingArch" | "readingTreeLibrary" | "readingBookstone" | "storybookCottage" | "readingMushrooms" | "mathAbacus" | "mathCrystals" | "mountainObservatory";
type MapLayout = {
	landmarks: Record<LandmarkName, Point | null>;
	readingVillageHouses: Point[];
	stages: { reading: Point[]; math: Point[] };
	river: Point[];
	splines: { id: string; type: "river" | "fence" | "cliff" | "talus"; points: Point[] }[];
	rotations: Record<string, number>;
	sharedStart: Point;
	directionSign: Point;
	bridgePositions: Point[];
	bridgeRotation: number;
	riverContinuationTarget: Point;
	largeAssets: Point[];
	decorations: { id: string; kind: "tree" | "flower" | "rock" | "bush"; x: number; z: number; modelUrl: string; scale: number; rotation: number }[];
	erasedDecorations: string[];
};

const layout = mapLayoutData as unknown as MapLayout;

export const MAP_WORLD_WIDTH = 136;
export const MAP_WORLD_DEPTH = 64;
export const WORLD_WIDTH = MAP_WORLD_WIDTH;
export const WORLD_DEPTH = MAP_WORLD_DEPTH;
export const MAP_ERASER_RADIUS = 3.4;
export const WORLD_SCALE = 52;
export const WORLD_PITCH = 0.82;
export const WORLD_PIXEL_WIDTH = WORLD_WIDTH * WORLD_SCALE;
export const WORLD_PIXEL_HEIGHT = WORLD_DEPTH * WORLD_SCALE * WORLD_PITCH;
export const MAP_SHARED_START = layout.sharedStart;
export const MAP_DIRECTION_SIGN_POSITION = layout.directionSign;
export const MAP_LANDMARKS = layout.landmarks;
export const MAP_READING_VILLAGE_HOUSES = layout.readingVillageHouses;
export type MapLandmarkKey = keyof typeof MAP_LANDMARKS;
export type MapLandmarkLayout = Record<MapLandmarkKey, readonly [number, number] | null>;
export const MAP_RIVER_POINTS = layout.river;
export const MAP_BRIDGE_POSITIONS = layout.bridgePositions;
export const MAP_BRIDGE_ROTATION = layout.bridgeRotation;
export const MAP_RIVER_CONTINUATION_TARGET = layout.riverContinuationTarget;
export const MAP_READING_SPECIALS = [
	MAP_LANDMARKS.readingTree,
	MAP_LANDMARKS.readingBlossom,
	MAP_LANDMARKS.readingArch,
	MAP_LANDMARKS.readingTreeLibrary,
	MAP_BRIDGE_POSITIONS[0],
	MAP_LANDMARKS.readingBookstone,
	MAP_LANDMARKS.storybookCottage,
	MAP_LANDMARKS.readingMushrooms,
].filter((point): point is Point => point !== null);
export const MAP_MATH_SPECIALS = [
	MAP_LANDMARKS.mathAbacus,
	MAP_LANDMARKS.mathCrystals,
	MAP_LANDMARKS.mountainObservatory,
].filter((point): point is Point => point !== null);

export function mountainBlendAt(x: number, z: number) {
	const biomeEdge = 61 + (z - 32) * 0.18 + Math.sin(z * 0.22) * 1.8;
	const blend = Math.min(1, Math.max(0, (x - (biomeEdge - 5)) / 10));
	return blend * blend * (3 - 2 * blend);
}

export const MAP_LARGE_ASSETS = [
	...Object.values(MAP_LANDMARKS).filter((point): point is Point => point !== null),
	...MAP_READING_VILLAGE_HOUSES,
	...layout.largeAssets,
];
export const READING_STOPS = layout.stages.reading.map(([x, z]) => [x / MAP_WORLD_WIDTH, z / MAP_WORLD_DEPTH] as const);
export const MATH_STOPS = layout.stages.math.map(([x, z]) => [x / MAP_WORLD_WIDTH, z / MAP_WORLD_DEPTH] as const);
export const MAP_STAGE_LAYOUT = layout.stages;
export const MAP_SPLINES = layout.splines;
export const MAP_ROTATIONS = layout.rotations;
export const MAP_DECORATIONS = layout.decorations;
export const MAP_ERASED_DECORATIONS = layout.erasedDecorations;
