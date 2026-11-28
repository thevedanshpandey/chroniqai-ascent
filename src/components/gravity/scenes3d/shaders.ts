/**
 * Shaders adapted from Scenes3D/black-hole (https://github.com/Scenes3D/black-hole)
 * MIT License — Copyright (c) 2024 sebastianvasquezechavarria1234
 * Based on original code by Bruno Simon (https://github.com/brunosimon/webgl-black-hole)
 * Perlin noise partial by Stefan Gustavson.
 */

export const PERLIN_3D_PERIODIC = /* glsl */ `
// Classic Perlin 3D Noise (Periodic) by Stefan Gustavson
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}

float perlin3dPeriodic(vec3 P, vec3 rep)
{
  vec3 Pi0 = mod(floor(P), rep);
  vec3 Pi1 = mod(Pi0 + vec3(1.0), rep);
  Pi0 = mod(Pi0, 289.0);
  Pi1 = mod(Pi1, 289.0);
  vec3 Pf0 = fract(P);
  vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}
`;

export const NOISES_VERTEX_SHADER = /* glsl */ `
in vec3 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    gl_Position = vec4(position, 1.0);
    vUv = uv;
}
`;

export const NOISES_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

in vec2 vUv;

${PERLIN_3D_PERIODIC}

layout(location = 0) out vec4 pc_FragColor;

void main()
{
    float uFrequency = 6.0;

    float noiseR = perlin3dPeriodic(vec3(vUv * uFrequency, 123.456), vec3(uFrequency)) * 0.5 + 0.5;
    float noiseG = perlin3dPeriodic(vec3(vUv * uFrequency, 456.789), vec3(uFrequency)) * 0.5 + 0.5;
    float noiseB = perlin3dPeriodic(vec3(vUv * uFrequency, 789.123), vec3(uFrequency)) * 0.5 + 0.5;

    pc_FragColor = vec4(noiseR, noiseG, noiseB, 1.0);
}
`;

export const BLACK_HOLE_DISC_VERTEX_SHADER = /* glsl */ `
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;

in vec3 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}
`;

export const BLACK_HOLE_DISC_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

uniform float uTime;
uniform sampler2D uNoiseTexture;
uniform vec3 uInnerColor;
uniform vec3 uMidColor;
uniform vec3 uOuterColor;

in vec2 vUv;

layout(location = 0) out vec4 pc_FragColor;

float inverseLerp(float v, float minValue, float maxValue)
{
    return (v - minValue) / (maxValue - minValue);
}

vec3 blendAdd(vec3 base, vec3 blend)
{
    return min(base + blend, vec3(1.55));
}

void main()
{
    vec4 color = vec4(0.0);
    color.a = 1.0;

    // Smooth layered orbital gas bands (warm white core -> golden highlights -> soft orange outer fade)
    float iterations = 4.0;
    for(float i = 0.0; i < iterations; i++)
    {
        float progress = i / (iterations - 1.0);
        float bandCenter = progress * 0.72;
        float intensity = 1.0 - abs(vUv.y - bandCenter) * 2.1;
        intensity = smoothstep(0.0, 1.0, clamp(intensity, 0.0, 1.0));

        vec2 uv = vUv;
        uv.y *= 1.65;
        uv.x += uTime * (0.14 / ((i * 2.2) + 1.0));

        // Multi-tap smoothing to remove coarse noise grain
        float n0 = texture(uNoiseTexture, uv).r;
        float n1 = texture(uNoiseTexture, uv + vec2(0.012, 0.0)).g;
        float n2 = texture(uNoiseTexture, uv - vec2(0.012, 0.008)).b;
        float noiseIntensity = smoothstep(0.18, 0.88, (n0 * 0.5 + n1 * 0.25 + n2 * 0.25));

        vec3 ringColor = mix(uInnerColor, uMidColor, smoothstep(0.0, 0.48, progress));
        ringColor = mix(ringColor, uOuterColor, smoothstep(0.42, 1.0, progress));

        // Luminous warm-white photon inner rim right outside the event horizon
        float innerBoost = (1.0 - smoothstep(0.0, 0.16, vUv.y)) * 0.55;
        ringColor += uInnerColor * innerBoost;

        ringColor *= (noiseIntensity * 0.82 + 0.18) * intensity * (0.48 - progress * 0.14);
        color.rgb = blendAdd(color.rgb, ringColor);
    }

    // Crisp inner cutoff around the event horizon + silky outer fade
    float innerEdge = smoothstep(0.0, 0.032, vUv.y);
    float outerEdge = smoothstep(0.98, 0.34, vUv.y);
    float edgesAttenuation = innerEdge * outerEdge;
    color.rgb *= edgesAttenuation;

    pc_FragColor = color;
}
`;

export const PHOTON_RING_VERTEX_SHADER = /* glsl */ `
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;

in vec3 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}
`;

export const PHOTON_RING_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

uniform vec3 uInnerColor;
uniform vec3 uMidColor;

in vec2 vUv;

layout(location = 0) out vec4 pc_FragColor;

void main()
{
    float dist = length(vUv - 0.5) * 2.0;

    // Razor-thin Gargantua photon ring hugging the dark r=0.95 event horizon sphere (Plane 2.8x2.8 -> dist ~0.68)
    float innerRing = exp(-pow((dist - 0.695) * 28.0, 2.0));
    float softCorona = exp(-pow((dist - 0.72) * 8.5, 2.0)) * 0.34;
    float horizonCut = smoothstep(0.655, 0.688, dist);

    vec3 col = mix(uMidColor, uInnerColor, innerRing) * (innerRing * 0.95 + softCorona) * horizonCut;
    float alpha = clamp((innerRing * 0.88 + softCorona) * horizonCut, 0.0, 1.0);

    pc_FragColor = vec4(col, alpha);
}
`;

export const BLACK_HOLE_PARTICLES_VERTEX_SHADER = /* glsl */ `
#define PI 3.1415926538

uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform float uTime;
uniform vec3 uInnerColor;
uniform vec3 uMidColor;
uniform vec3 uOuterColor;
uniform float uViewHeight;
uniform float uSize;

in float aProgress;
in float aSize;
in float aRandom;

out vec3 vColor;
out float vAlpha;

void main()
{
    float concentration = 0.035;
    float outerProgress = smoothstep(0.0, 1.0, aProgress);
    outerProgress = mix(concentration, outerProgress, pow(aRandom, 1.85));

    float radius = 1.03 + outerProgress * 4.25;
    float angle = outerProgress * 3.5 - uTime * (1.0 - outerProgress * 0.72) * 1.15;

    // Subtle thin disc thickness for genuine 3D volumetric richness without scatter noise
    float verticalSpread = (aRandom - 0.5) * 0.08 * outerProgress;

    vec3 newPosition = vec3(
        sin(angle) * radius,
        verticalSpread,
        cos(angle) * radius
    );

    vec4 modelViewPosition = modelViewMatrix * vec4(newPosition, 1.0);
    gl_Position = projectionMatrix * modelViewPosition;

    gl_PointSize = aSize * uSize * uViewHeight;
    gl_PointSize *= (1.0 / - modelViewPosition.z);

    vec3 c = mix(uInnerColor, uMidColor, smoothstep(0.0, 0.42, outerProgress));
    vColor = mix(c, uOuterColor, smoothstep(0.38, 1.0, outerProgress));
    vAlpha = (1.0 - smoothstep(0.68, 1.0, outerProgress)) * 0.28;
}
`;

export const BLACK_HOLE_PARTICLES_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

layout(location = 0) out vec4 pc_FragColor;

in vec3 vColor;
in float vAlpha;

void main()
{
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    if(distanceToCenter > 0.5)
        discard;

    // Soft Gaussian falloff eliminates harsh pixel grain
    float soft = smoothstep(0.5, 0.05, distanceToCenter);
    soft *= soft;

    pc_FragColor = vec4(vColor, soft * vAlpha);
}
`;

export const INFALLING_TRAILS_VERTEX_SHADER = /* glsl */ `
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform float uTime;
uniform float uAttraction;
uniform float uAspect;

in vec3 position; // (phaseOffset, startAngle, inclination)
in vec2 uv;       // (u: 0 at head -> 1 at tail, v: -1 or +1 side)

out vec2 vUv;
out float vFade;

vec3 computeSpiralPos(float lifeProgress, float startAngle, float inclination, float attraction)
{
    // Non-linear acceleration: slow wide capture -> rapid inward gravitational fall
    float accel = mix(1.65, 2.35, attraction);
    float r = mix(6.05, 1.01, pow(lifeProgress, accel));

    // Conservation of angular momentum: swirl speed rises sharply as radius shrinks
    float swirl = startAngle + lifeProgress * (2.6 + attraction * 2.1) + (1.0 / max(r, 0.65)) * 2.4;

    // Particles start from varied 3D directions and flatten subtly toward the accretion plane
    float elev = inclination * (1.0 - pow(lifeProgress, 1.35) * 0.72) * (r * 0.34);

    return vec3(
        cos(swirl) * r,
        elev,
        sin(swirl) * r
    );
}

void main()
{
    vUv = uv;

    float phaseOffset = position.x;
    float startAngle = position.y;
    float inclination = position.z;

    float speed = mix(0.085, 0.165, uAttraction);
    float headProgress = fract(uTime * speed + phaseOffset);

    // Trail length stretches as the particle accelerates near the event horizon
    float trailSpan = mix(0.065, 0.145, pow(headProgress, 1.4)) * mix(0.72, 1.15, uAttraction);
    float sampleProgress = max(0.0, headProgress - uv.x * trailSpan);

    vec3 worldPos = computeSpiralPos(sampleProgress, startAngle, inclination, uAttraction);
    vec3 prevWorldPos = computeSpiralPos(max(0.0, sampleProgress - 0.008), startAngle, inclination, uAttraction);

    vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
    vec4 prevClipPos = projectionMatrix * modelViewMatrix * vec4(prevWorldPos, 1.0);

    vec2 ndc = clipPos.xy / max(abs(clipPos.w), 0.0001);
    vec2 prevNdc = prevClipPos.xy / max(abs(prevClipPos.w), 0.0001);

    vec2 dir = ndc - prevNdc;
    dir.x *= uAspect;
    float dirLen = length(dir);
    vec2 tangent = dirLen > 0.00001 ? dir / dirLen : vec2(1.0, 0.0);
    vec2 normal = vec2(-tangent.y, tangent.x);
    normal.x /= max(uAspect, 0.1);

    // Taper smoothly from luminous head (uv.x=0) down to zero at tail (uv.x=1)
    float headShape = sin(clamp(1.0 - uv.x, 0.0, 1.0) * 1.5707963);
    float halfWidth = mix(0.002, 0.0095, headShape) * (0.75 + 0.35 * uAttraction);

    clipPos.xy += normal * uv.y * halfWidth * clipPos.w;
    gl_Position = clipPos;

    // Smooth entry fade at outer edge + natural disappearance right at the event horizon
    float entryFade = smoothstep(0.0, 0.16, headProgress);
    float horizonFade = 1.0 - smoothstep(0.84, 0.995, headProgress);
    float tailFade = pow(1.0 - uv.x, 1.9);

    vFade = entryFade * horizonFade * tailFade;
}
`;

export const INFALLING_TRAILS_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

uniform vec3 uInnerColor;
uniform vec3 uMidColor;

in vec2 vUv;
in float vFade;

layout(location = 0) out vec4 pc_FragColor;

void main()
{
    float crossEdge = 1.0 - abs(vUv.y);
    crossEdge = smoothstep(0.0, 0.85, crossEdge);

    vec3 col = mix(uMidColor, uInnerColor, pow(1.0 - vUv.x, 2.0));
    float alpha = crossEdge * vFade * 0.62;

    if(alpha < 0.004)
        discard;

    pc_FragColor = vec4(col, alpha);
}
`;

export const STARS_PARTICLES_VERTEX_SHADER = /* glsl */ `
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform float uViewHeight;
uniform float uSize;

in vec3 position;
in float aSize;
in vec3 aColor;

out vec3 vColor;

void main()
{
    vec4 modelViewPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * modelViewPosition;

    gl_PointSize = aSize * uSize * uViewHeight;
    vColor = aColor;
}
`;

export const STARS_PARTICLES_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

layout(location = 0) out vec4 pc_FragColor;

in vec3 vColor;

void main()
{
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    if(distanceToCenter > 0.5)
        discard;

    float soft = smoothstep(0.5, 0.08, distanceToCenter);
    pc_FragColor = vec4(vColor, soft * 0.72);
}
`;

export const DISTORTION_ACTIVE_VERTEX_SHADER = /* glsl */ `
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;

in vec3 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}
`;

export const DISTORTION_ACTIVE_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

in vec2 vUv;

layout(location = 0) out vec4 pc_FragColor;

float inverseLerp(float v, float minValue, float maxValue)
{
    return (v - minValue) / (maxValue - minValue);
}

float remap(float v, float inMin, float inMax, float outMin, float outMax)
{
    float t = inverseLerp(v, inMin, inMax);
    return mix(outMin, outMax, t);
}

void main()
{
    float distanceToCenter = length(vUv - 0.5);
    float radialStrength = remap(distanceToCenter, 0.0, 0.16, 1.0, 0.0);
    radialStrength = smoothstep(0.0, 1.0, radialStrength);

    pc_FragColor = vec4(radialStrength, 1.0, 1.0, 1.0);
}
`;

export const DISTORTION_MASK_VERTEX_SHADER = /* glsl */ `
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;

in vec3 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}
`;

export const DISTORTION_MASK_FRAGMENT_SHADER = /* glsl */ `
precision highp float;
precision highp int;

in vec2 vUv;

layout(location = 0) out vec4 pc_FragColor;

float inverseLerp(float v, float minValue, float maxValue)
{
    return (v - minValue) / (maxValue - minValue);
}

float remap(float v, float inMin, float inMax, float outMin, float outMax)
{
    float t = inverseLerp(v, inMin, inMax);
    return mix(outMin, outMax, t);
}

void main()
{
    float distanceToCenter = length(vUv - 0.5);
    float radialStrength = remap(distanceToCenter, 0.0, 0.16, 1.0, 0.0);
    radialStrength = smoothstep(0.0, 1.0, radialStrength);

    float alpha = smoothstep(0.0, 1.0, remap(distanceToCenter, 0.4, 0.5, 1.0, 0.0));

    pc_FragColor = vec4(radialStrength, 0.0, 0.0, alpha);
}
`;

export const FINAL_VERTEX_SHADER = /* glsl */ `
in vec3 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}
`;

export const FINAL_FRAGMENT_SHADER = /* glsl */ `
#define PI 3.1415926538

precision highp float;
precision highp int;

in vec2 vUv;

uniform sampler2D uSpaceTexture;
uniform sampler2D uDistortionTexture;
uniform vec2 uBlackHolePosition;
uniform float uRGBShiftRadius;

layout(location = 0) out vec4 pc_FragColor;

vec3 getRGBShiftedColor(sampler2D _texture, vec2 _uv, float _radius)
{
    vec3 angle = vec3(
        PI * 2.0 / 3.0,
        PI * 4.0 / 3.0,
        0.0
    );

    vec3 color = vec3(0.0);
    color.r = texture(_texture, _uv + vec2(sin(angle.r) * _radius, cos(angle.r) * _radius)).r;
    color.g = texture(_texture, _uv + vec2(sin(angle.g) * _radius, cos(angle.g) * _radius)).g;
    color.b = texture(_texture, _uv + vec2(sin(angle.b) * _radius, cos(angle.b) * _radius)).b;

    return color;
}

vec3 sampleCinematicBloom(sampler2D _tex, vec2 _uv)
{
    vec3 bloom = vec3(0.0);
    float totalWeight = 0.0;

    // 8 radial taps across two soft radii to produce subtle Gargantua glow without washing out detail
    for(int i = 0; i < 8; i++)
    {
        float a = float(i) * (PI * 0.25);
        vec2 dir = vec2(cos(a), sin(a));

        vec3 s1 = texture(_tex, _uv + dir * 0.0085).rgb;
        vec3 s2 = texture(_tex, _uv + dir * 0.021).rgb;

        float l1 = max(s1.r, max(s1.g, s1.b));
        float l2 = max(s2.r, max(s2.g, s2.b));

        float w1 = smoothstep(0.32, 0.92, l1);
        float w2 = smoothstep(0.36, 0.96, l2) * 0.65;

        bloom += s1 * w1 + s2 * w2;
        totalWeight += 1.65;
    }

    return bloom / max(totalWeight, 1.0);
}

void main()
{
    vec4 distortionColor = texture(uDistortionTexture, vUv);
    float distortionIntensity = distortionColor.r;

    vec2 towardCenter = vUv - uBlackHolePosition;
    towardCenter *= - distortionIntensity * 1.85;

    vec2 distortedUv = vUv + towardCenter;

    vec3 baseColor = getRGBShiftedColor(uSpaceTexture, distortedUv, uRGBShiftRadius);
    vec3 bloom = sampleCinematicBloom(uSpaceTexture, distortedUv);

    // Keep the inner event horizon crisp & deep black by attenuating bloom inside the core shadow
    float distFromHole = length(vUv - uBlackHolePosition);
    float horizonBloomMask = smoothstep(0.06, 0.105, distFromHole);
    vec3 outColor = baseColor + bloom * (0.36 * horizonBloomMask);

    // Soft photographic highlight rolloff so warm-white core glows naturally without harsh clipping
    outColor = outColor / (1.0 + outColor * 0.26);

    // Seamless circular edge blend into #05080F while keeping the event horizon shadow deep black
    float edgeFeather = 1.0 - smoothstep(0.36, 0.492, distFromHole);
    float luma = max(outColor.r, max(outColor.g, outColor.b));
    float centerShadow = 1.0 - smoothstep(0.052, 0.105, distFromHole);
    float alpha = max(clamp(luma * 2.5, 0.0, 1.0), centerShadow) * edgeFeather;

    pc_FragColor = vec4(outColor * edgeFeather, alpha);
}
`;
