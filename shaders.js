export const vertShader = `
attribute vec3 aTargetHeart;
attribute vec3 aTargetFlower;
attribute vec3 aTargetSaturn;
attribute vec3 aTargetBurst;
attribute float aSeed;

uniform float uTime;
uniform float uMorph;
uniform int uTemplateA;
uniform int uTemplateB;
uniform float uExpansion;

varying float vSeed;
varying float vDepth;

vec3 getTemplatePos(int id) {
  if (id == 0) return aTargetHeart;
  if (id == 1) return aTargetFlower;
  if (id == 2) return aTargetSaturn;
  return aTargetBurst;
}

void main() {
  vSeed = aSeed;
  vec3 posA = getTemplatePos(uTemplateA);
  vec3 posB = getTemplatePos(uTemplateB);
  vec3 morphed = mix(posA, posB, uMorph);

  float t = uTime * 0.5 + aSeed * 10.0;
  morphed += 0.05 * vec3(
    sin(t + aSeed * 3.7),
    cos(t * 1.3 + aSeed * 5.1),
    sin(t * 0.7 + aSeed * 2.9)
  );

  morphed *= uExpansion;

  vec4 mvPosition = modelViewMatrix * vec4(morphed, 1.0);
  vDepth = -mvPosition.z;

  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = 2.0 + 22.0 / (1.0 + vDepth * 0.3);
}
`;

export const fragShader = `
precision highp float;

varying float vSeed;
varying float vDepth;

uniform vec3 uBaseColor;
uniform vec3 uAccentColor;
uniform float uColorMix;
uniform float uGlow;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = dot(p, p);
  if (r > 1.0) discard;

  float alpha = smoothstep(1.0, 0.3, r);
  float flicker = 0.5 + 0.5 * sin(vSeed * 20.0 + vDepth * 0.5);
  vec3 color = mix(uBaseColor, uAccentColor, uColorMix * flicker);
  float glowFactor = pow(1.0 - r, 2.0) * (0.3 + uGlow * 1.0);
  color += glowFactor * vec3(1.5, 1.4, 1.8);

  gl_FragColor = vec4(color, alpha);
}
`;
