// Feature flags. Anything switched off here renders nothing and its code is never downloaded.
export const features = {
  // Interactive 3D Lab (between Selected Work and What I solve).
  // Keep false until public/models/dar-mini.glb, public/images/3d-lab-poster.jpg and LAB_3D.demoUrl exist.
  enable3DLab: false,
}

// 3D Lab content and assets. Paths are served from /public.
export const LAB_3D = {
  modelUrl: '/models/dar-mini.glb',
  posterUrl: '/images/3d-lab-poster.jpg',
  posterAlt: 'Still render of the 3D truck and route scene',
  // Standalone DAR 3D demo. While empty, the hotspot card and the "Full 3D showcase" link are not rendered.
  demoUrl: '',
  // Hotspot anchor in model space and camera start; tune once the real model is in.
  hotspotPosition: [0, 1.1, 0],
  camera: [4.5, 2.6, 5.5],
}
