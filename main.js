import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { vertShader, fragShader } from './shaders.js';

// Canvas + renderer
const canvas = document.getElementById('three-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 6);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// === PARTICLE SYSTEM ===
const PARTICLE_COUNT = 8000;

const positions     = new Float32Array(PARTICLE_COUNT * 3);
const targetHeart   = new Float32Array(PARTICLE_COUNT * 3);
const targetFlower  = new Float32Array(PARTICLE_COUNT * 3);
const targetSaturn  = new Float32Array(PARTICLE_COUNT * 3);
const targetBurst   = new Float32Array(PARTICLE_COUNT * 3);
const randomSeed    = new Float32Array(PARTICLE_COUNT);

for (let i=0; i<PARTICLE_COUNT; i++){
  const i3 = i*3;
  const r = Math.random()*1.5;
  const theta = Math.random()*Math.PI*2;
  const phi = Math.acos(2*Math.random()-1);
  positions[i3] = r*Math.sin(phi)*Math.cos(theta);
  positions[i3+1] = r*Math.cos(phi);
  positions[i3+2] = r*Math.sin(phi)*Math.sin(theta);
  randomSeed[i] = Math.random();
}

// Template functions (heart, flower, saturn, burst)
function fillHeart(target){ /* ... same code as original ... */ }
function fillFlower(target,p=6){ /* ... */ }
function fillSaturn(target){ /* ... */ }
function fillBurst(target){ /* ... */ }

fillHeart(targetHeart);
fillFlower(targetFlower,7);
fillSaturn(targetSaturn);
fillBurst(targetBurst);

// Geometry + material
const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions,3));
geometry.setAttribute('aTargetHeart', new THREE.BufferAttribute(targetHeart,3));
geometry.setAttribute('aTargetFlower', new THREE.BufferAttribute(targetFlower,3));
geometry.setAttribute('aTargetSaturn', new THREE.BufferAttribute(targetSaturn,3));
geometry.setAttribute('aTargetBurst', new THREE.BufferAttribute(targetBurst,3));
geometry.setAttribute('aSeed', new THREE.BufferAttribute(randomSeed,1));

const uniforms = {
  uTime: { value:0 },
  uMorph:{ value:0 },
  uTemplateA:{ value:0 },
  uTemplateB:{ value:0 },
  uExpansion:{ value:1.0 },
  uBaseColor:{ value: new THREE.Color(0xff4d6a) },
  uAccentColor:{ value: new THREE.Color(0x73ffe9) },
  uColorMix:{ value:0.2 },
  uGlow:{ value:0.4 }
};

const material = new THREE.ShaderMaterial({
  transparent:true,
  depthWrite:false,
  blending:THREE.AdditiveBlending,
  uniforms,
  vertexShader: vertShader,
  fragmentShader: fragShader
});

const points = new THREE.Points(geometry, material);
scene.add(points);

// MediaPipe hand tracking
const videoEl = document.getElementById('webcam');
let latestHand = null;
const hands = new Hands({ locateFile:(f)=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}` });
hands.setOptions({ maxNumHands:1, modelComplexity:1, minDetectionConfidence:0.7, minTrackingConfidence:0.7 });
hands.onResults(r=>{ latestHand = r.multiHandLandmarks?.[0]??null; });
const mpCamera = new Camera(videoEl,{ onFrame:()=>hands.send({image:videoEl}), width:640, height:480 });
mpCamera.start();

// Gesture → Particle control
let currentTemplate=0, targetTemplate=0, morph=0, lastX=null, swipeCooldown=0;
function updateFromHand(dt){ /* ... same logic ... */ }

// Animation loop
let lastTime = performance.now()/1000;
function animate(){
  requestAnimationFrame(animate);
  const now = performance.now()/1000;
  const dt = now-lastTime;
  lastTime=now;
  uniforms.uTime.value=now;
  updateFromHand(dt);
  points.rotation.y+=dt*0.1;
  points.rotation.x+=dt*0.03;
  renderer.render(scene,camera);
}
animate();
