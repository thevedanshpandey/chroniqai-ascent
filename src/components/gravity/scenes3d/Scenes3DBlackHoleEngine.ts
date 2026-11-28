/**
 * WebGL Black Hole Engine adapted from Scenes3D/black-hole
 * (https://github.com/Scenes3D/black-hole)
 * MIT License — Copyright (c) 2024 sebastianvasquezechavarria1234
 * Based on original code by Bruno Simon (https://github.com/brunosimon/webgl-black-hole)
 */

import * as THREE from "three";
import {
  BLACK_HOLE_DISC_FRAGMENT_SHADER,
  BLACK_HOLE_DISC_VERTEX_SHADER,
  BLACK_HOLE_PARTICLES_FRAGMENT_SHADER,
  BLACK_HOLE_PARTICLES_VERTEX_SHADER,
  DISTORTION_ACTIVE_FRAGMENT_SHADER,
  DISTORTION_ACTIVE_VERTEX_SHADER,
  DISTORTION_MASK_FRAGMENT_SHADER,
  DISTORTION_MASK_VERTEX_SHADER,
  FINAL_FRAGMENT_SHADER,
  FINAL_VERTEX_SHADER,
  NOISES_FRAGMENT_SHADER,
  NOISES_VERTEX_SHADER,
  STARS_PARTICLES_FRAGMENT_SHADER,
  STARS_PARTICLES_VERTEX_SHADER,
} from "./shaders";

export interface Scenes3DBlackHoleHandle {
  setScrollProgress: (progress: number) => void;
  setMouseOffset: (nx: number, ny: number) => void;
  setViewportActive: (active: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

export interface WebGLProbeResult {
  supported: boolean;
  isSoftwareGl: boolean;
}

export function probeScenes3DWebGL(): WebGLProbeResult {
  try {
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) as
      | WebGL2RenderingContext
      | null;

    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }

    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

export function mountScenes3DBlackHole(
  container: HTMLElement,
  isSoftwareGl: boolean
): Scenes3DBlackHoleHandle | null {
  const rect = container.getBoundingClientRect();
  const initialWidth = Math.max(rect.width, 1);
  const initialHeight = Math.max(rect.height, 1);
  const isMobile = window.innerWidth < 768;
  const pixelRatio = isSoftwareGl
    ? 1
    : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(initialWidth, initialHeight, false);
  renderer.setPixelRatio(pixelRatio);

  renderer.domElement.style.position = "absolute";
  renderer.domElement.style.inset = "0";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  renderer.domElement.style.pointerEvents = "none";

  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const gl = renderer.getContext() as WebGL2RenderingContext;
  const hasFloatLinear =
    Boolean(gl.getExtension("EXT_color_buffer_float")) &&
    Boolean(gl.getExtension("OES_texture_float_linear"));
  const hasHalfFloatLinear =
    Boolean(gl.getExtension("EXT_color_buffer_half_float")) ||
    Boolean(gl.getExtension("OES_texture_half_float_linear"));

  // Scenes matching original Renderer.js
  const spaceScene = new THREE.Scene();
  const distortionScene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, initialWidth / initialHeight, 0.1, 1000);
  camera.rotation.reorder("YXZ");
  spaceScene.add(camera);

  // Pull camera slightly back with matching grazing angle so entire r=5..6 disc remains 100% unclipped
  const lookTarget = new THREE.Vector3(0, 0, 0);
  let targetScroll = 0;
  let currentScroll = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;

  const updateCameraFromScroll = (p: number, mx = 0, my = 0) => {
    const angle = THREE.MathUtils.lerp(0.785, 0.42, p) + mx * 0.08;
    const radiusXZ = THREE.MathUtils.lerp(12.5, 11.6, p);
    const elevation = THREE.MathUtils.lerp(3.4, 2.75, p) + my * 0.25;

    camera.position.set(
      Math.cos(angle) * radiusXZ,
      elevation,
      Math.sin(angle) * radiusXZ
    );
    camera.lookAt(lookTarget);
    camera.updateMatrixWorld();
  };
  updateCameraFromScroll(0);

  // 1. Procedural 3D Periodic Perlin Noise Texture (Noises.js)
  const noiseScene = new THREE.Scene();
  const noiseCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  const noiseGeom = new THREE.PlaneGeometry(2, 2);
  const noiseMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: NOISES_VERTEX_SHADER,
    fragmentShader: NOISES_FRAGMENT_SHADER,
  });
  const noisePlane = new THREE.Mesh(noiseGeom, noiseMat);
  noisePlane.frustumCulled = false;
  noiseScene.add(noisePlane);

  const noiseTarget = new THREE.WebGLRenderTarget(128, 128, {
    generateMipmaps: false,
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
  });
  renderer.setRenderTarget(noiseTarget);
  renderer.render(noiseScene, noiseCamera);
  renderer.setRenderTarget(null);

  // Original #ffcc44 / #ff8822 / #ff4400 BlackHole uniforms
  const commonUniforms = {
    uInnerColor: { value: new THREE.Color("#ffcc44") },
    uMidColor: { value: new THREE.Color("#ff8822") },
    uOuterColor: { value: new THREE.Color("#ff4400") },
  };

  // 2. Accretion Disc (BlackHole.js -> setDisc)
  const discGeom = new THREE.CylinderGeometry(5, 1, 0, 64, 10, true);
  const discMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uNoiseTexture: { value: noiseTarget.texture },
      uInnerColor: commonUniforms.uInnerColor,
      uMidColor: commonUniforms.uMidColor,
      uOuterColor: commonUniforms.uOuterColor,
    },
    vertexShader: BLACK_HOLE_DISC_VERTEX_SHADER,
    fragmentShader: BLACK_HOLE_DISC_FRAGMENT_SHADER,
  });
  const discMesh = new THREE.Mesh(discGeom, discMat);
  spaceScene.add(discMesh);

  // 3. Orbiting Black Hole Particles (BlackHole.js -> setParticles)
  const bhParticleCount = isSoftwareGl ? 14000 : isMobile ? 24000 : 50000;
  const bhDummyPositions = new Float32Array(bhParticleCount * 3);
  const bhDistanceArray = new Float32Array(bhParticleCount);
  const bhSizeArray = new Float32Array(bhParticleCount);
  const bhRandomArray = new Float32Array(bhParticleCount);

  for (let i = 0; i < bhParticleCount; i++) {
    bhDistanceArray[i] = Math.random();
    bhSizeArray[i] = Math.random();
    bhRandomArray[i] = Math.random();
  }

  const bhParticlesGeom = new THREE.BufferGeometry();
  bhParticlesGeom.setAttribute("position", new THREE.Float32BufferAttribute(bhDummyPositions, 3));
  bhParticlesGeom.setAttribute("aProgress", new THREE.Float32BufferAttribute(bhDistanceArray, 1));
  bhParticlesGeom.setAttribute("aSize", new THREE.Float32BufferAttribute(bhSizeArray, 1));
  bhParticlesGeom.setAttribute("aRandom", new THREE.Float32BufferAttribute(bhRandomArray, 1));
  bhParticlesGeom.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 6.0);

  const bhParticlesMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uInnerColor: commonUniforms.uInnerColor,
      uMidColor: commonUniforms.uMidColor,
      uOuterColor: commonUniforms.uOuterColor,
      uViewHeight: { value: initialHeight * pixelRatio * 1.9 },
      uSize: { value: 0.015 },
    },
    vertexShader: BLACK_HOLE_PARTICLES_VERTEX_SHADER,
    fragmentShader: BLACK_HOLE_PARTICLES_FRAGMENT_SHADER,
  });
  const bhPoints = new THREE.Points(bhParticlesGeom, bhParticlesMat);
  bhPoints.frustumCulled = false;
  spaceScene.add(bhPoints);

  // 4. Spherical Background Starfield (Stars.js)
  const starsCount = isSoftwareGl ? 6000 : isMobile ? 15000 : 35000;
  const starPositions = new Float32Array(starsCount * 3);
  const starSizes = new Float32Array(starsCount);
  const starColors = new Float32Array(starsCount * 3);
  const tempColor = new THREE.Color();

  for (let i = 0; i < starsCount; i++) {
    const stride = i * 3;
    const theta = 2 * Math.PI * Math.random();
    const phi = Math.acos(THREE.MathUtils.clamp(2 * Math.random() - 1.0, -1, 1));
    starPositions[stride + 0] = Math.cos(theta) * Math.sin(phi) * 400;
    starPositions[stride + 1] = Math.sin(theta) * Math.sin(phi) * 400;
    starPositions[stride + 2] = Math.cos(phi) * 400;
    starSizes[i] = Math.random();

    tempColor.set(`hsl(${Math.round(360 * Math.random())}, 100%, 80%)`);
    starColors[stride + 0] = tempColor.r;
    starColors[stride + 1] = tempColor.g;
    starColors[stride + 2] = tempColor.b;
  }

  const starsGeom = new THREE.BufferGeometry();
  starsGeom.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
  starsGeom.setAttribute("aSize", new THREE.Float32BufferAttribute(starSizes, 1));
  starsGeom.setAttribute("aColor", new THREE.Float32BufferAttribute(starColors, 3));

  const starsMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uViewHeight: { value: initialHeight * pixelRatio },
      uSize: { value: 0.0012 },
    },
    vertexShader: STARS_PARTICLES_VERTEX_SHADER,
    fragmentShader: STARS_PARTICLES_FRAGMENT_SHADER,
  });
  const starsPoints = new THREE.Points(starsGeom, starsMat);
  starsPoints.frustumCulled = false;
  spaceScene.add(starsPoints);

  // 5. Gravitational Lensing Distortion Planes (BlackHole.js -> setDistortion)
  const distActiveGeom = new THREE.PlaneGeometry(1, 1);
  const distActiveMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: THREE.DoubleSide,
    transparent: true,
    vertexShader: DISTORTION_ACTIVE_VERTEX_SHADER,
    fragmentShader: DISTORTION_ACTIVE_FRAGMENT_SHADER,
  });
  const distActiveMesh = new THREE.Mesh(distActiveGeom, distActiveMat);
  distActiveMesh.scale.set(10, 10, 10);
  distortionScene.add(distActiveMesh);

  const distMaskGeom = new THREE.PlaneGeometry(1, 1);
  const distMaskMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: THREE.DoubleSide,
    transparent: true,
    vertexShader: DISTORTION_MASK_VERTEX_SHADER,
    fragmentShader: DISTORTION_MASK_FRAGMENT_SHADER,
  });
  const distMaskMesh = new THREE.Mesh(distMaskGeom, distMaskMat);
  distMaskMesh.scale.set(10, 10, 10);
  distMaskMesh.rotation.x = Math.PI * 0.5;
  distortionScene.add(distMaskMesh);

  // 6. Multi-Pass Composition Render Targets (Renderer.js -> setComposition)
  const targetScale = isSoftwareGl ? 1.0 : 1.75;
  const spaceTarget = new THREE.WebGLRenderTarget(
    Math.max(1, Math.round(initialWidth * targetScale)),
    Math.max(1, Math.round(initialHeight * targetScale)),
    {
      magFilter: THREE.LinearFilter,
      minFilter: THREE.LinearFilter,
      type: hasHalfFloatLinear ? THREE.HalfFloatType : THREE.UnsignedByteType,
    }
  );

  const distortionTarget = new THREE.WebGLRenderTarget(
    Math.max(1, Math.round(initialWidth * 0.5)),
    Math.max(1, Math.round(initialHeight * 0.5)),
    hasFloatLinear
      ? {
          magFilter: THREE.LinearFilter,
          minFilter: THREE.LinearFilter,
          format: THREE.RedFormat,
          type: THREE.FloatType,
        }
      : {
          magFilter: THREE.LinearFilter,
          minFilter: THREE.LinearFilter,
          format: THREE.RGBAFormat,
          type: hasHalfFloatLinear ? THREE.HalfFloatType : THREE.UnsignedByteType,
        }
  );

  const finalMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    depthWrite: false,
    depthTest: false,
    transparent: true,
    uniforms: {
      uSpaceTexture: { value: spaceTarget.texture },
      uDistortionTexture: { value: distortionTarget.texture },
      uBlackHolePosition: { value: new THREE.Vector2(0.5, 0.5) },
      uRGBShiftRadius: { value: 0.00001 },
    },
    vertexShader: FINAL_VERTEX_SHADER,
    fragmentShader: FINAL_FRAGMENT_SHADER,
  });
  const finalGeom = new THREE.PlaneGeometry(2, 2);
  const finalPlane = new THREE.Mesh(finalGeom, finalMat);
  finalPlane.frustumCulled = false;
  const finalScene = new THREE.Scene();
  finalScene.add(finalPlane);

  const projectedHolePos = new THREE.Vector3(0, 0, 0);

  let disposed = false;
  let activeInViewport = true;
  let frameId = 0;
  let lastTime = performance.now();
  let elapsed = 0;

  function afterDraw(cb: () => void) {
    if (disposed || !activeInViewport) return;
    const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!sync) {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    gl.flush();
    const poll = () => {
      if (disposed || !activeInViewport) {
        gl.deleteSync(sync);
        return;
      }
      const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  const renderFrame = (now?: number) => {
    if (disposed || !activeInViewport) return;
    const currentNow = typeof now === "number" ? now : performance.now();
    const dt = Math.min((currentNow - lastTime) * 0.001, 0.05);
    lastTime = currentNow;
    elapsed += dt;

    currentScroll = THREE.MathUtils.damp(currentScroll, targetScroll, 5.5, dt);
    currentMouseX = THREE.MathUtils.damp(currentMouseX, targetMouseX, 4.5, dt);
    currentMouseY = THREE.MathUtils.damp(currentMouseY, targetMouseY, 4.5, dt);
    updateCameraFromScroll(currentScroll, currentMouseX, currentMouseY);

    projectedHolePos.set(0, 0, 0).project(camera);
    const screenX = projectedHolePos.x * 0.5 + 0.5;
    const screenY = projectedHolePos.y * 0.5 + 0.5;

    discMat.uniforms.uTime.value = elapsed;
    bhParticlesMat.uniforms.uTime.value = elapsed + 9999.0;
    distActiveMesh.lookAt(camera.position);
    finalMat.uniforms.uBlackHolePosition.value.set(screenX, screenY);

    renderer.autoClearColor = true;
    renderer.setRenderTarget(spaceTarget);
    renderer.render(spaceScene, camera);

    renderer.setRenderTarget(distortionTarget);
    renderer.render(distortionScene, camera);

    renderer.setRenderTarget(null);
    renderer.render(finalScene, camera);

    if (isSoftwareGl) {
      afterDraw(() => renderFrame());
    } else {
      frameId = requestAnimationFrame(renderFrame);
    }
  };

  frameId = requestAnimationFrame(renderFrame);

  return {
    setScrollProgress(progress: number) {
      targetScroll = THREE.MathUtils.clamp(progress, 0, 1);
    },
    setMouseOffset(nx: number, ny: number) {
      targetMouseX = Number.isFinite(nx) ? THREE.MathUtils.clamp(nx, -1, 1) : 0;
      targetMouseY = Number.isFinite(ny) ? THREE.MathUtils.clamp(ny, -1, 1) : 0;
    },
    setViewportActive(active: boolean) {
      if (active && !activeInViewport) {
        activeInViewport = true;
        lastTime = performance.now();
        if (isSoftwareGl) {
          afterDraw(() => renderFrame());
        } else {
          frameId = requestAnimationFrame(renderFrame);
        }
      } else {
        activeInViewport = active;
      }
    },
    resize() {
      const nextRect = container.getBoundingClientRect();
      const w = Math.max(nextRect.width, 1);
      const h = Math.max(nextRect.height, 1);
      const nextDpr = isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h, false);

      spaceTarget.setSize(
        Math.max(1, Math.round(w * targetScale)),
        Math.max(1, Math.round(h * targetScale))
      );
      distortionTarget.setSize(
        Math.max(1, Math.round(w * 0.5)),
        Math.max(1, Math.round(h * 0.5))
      );

      bhParticlesMat.uniforms.uViewHeight.value = h * nextDpr * 1.9;
      starsMat.uniforms.uViewHeight.value = h * nextDpr;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);

      noiseGeom.dispose();
      noiseMat.dispose();
      noiseTarget.dispose();

      discGeom.dispose();
      discMat.dispose();

      bhParticlesGeom.dispose();
      bhParticlesMat.dispose();

      starsGeom.dispose();
      starsMat.dispose();

      distActiveGeom.dispose();
      distActiveMat.dispose();
      distMaskGeom.dispose();
      distMaskMat.dispose();

      spaceTarget.dispose();
      distortionTarget.dispose();
      finalGeom.dispose();
      finalMat.dispose();

      renderer.renderLists.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
