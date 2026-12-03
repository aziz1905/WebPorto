'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { PixelStar } from './PixelStar';
import { PixelPalette, PixelGamepad } from './PixelIcons';

interface AssetShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MODELS_3D = [
  { id: 'riffle-team', name: 'Rifle Team', file: '/3d.pixle/riffle-team.fbx', team: 'TEAM' },
  { id: 'riffle-enemy', name: 'Rifle Enemy', file: '/3d.pixle/riffle-enemy.fbx', team: 'ENEMY' },
  { id: 'medic', name: 'Medic Team', file: '/3d.pixle/medic-team.fbx', team: 'TEAM' },
  { id: 'trench', name: 'Trench Team', file: '/3d.pixle/trench-team.fbx', team: 'TEAM' },
  { id: 'breacher', name: 'Breacher Enemy', file: '/3d.pixle/breacher-enemy.fbx', team: 'ENEMY' },
  { id: 'decoy', name: 'Decoy Enemy', file: '/3d.pixle/decoy-enemy.fbx', team: 'ENEMY' },
  { id: 'flame', name: 'Flame Enemy', file: '/3d.pixle/flame-enemy.fbx', team: 'ENEMY' },
  { id: 'mortir', name: 'Mortir Cannon', file: '/3d.pixle/Mortir.fbx', team: 'PROP' },
  { id: 'tree', name: 'Low-Poly Tree', file: '/3d.pixle/pohon100%25.fbx', team: 'ENV' },
];

const PIXEL_SPRITES = [
  {
    name: 'Kodok Idle / Walk (Right)',
    src: '/3d.pixle/Kodok2R.gif',
    game: 'Rage Ribbit',
    source: 'Kodok2R.aseprite',
  },
  {
    name: 'Kodok Idle / Walk (Left)',
    src: '/3d.pixle/Kodok3L.gif',
    game: 'Rage Ribbit',
    source: 'Kodok3L.aseprite',
  },
];

const ASEPRITE_PACK = [
  'Kodok1.aseprite',
  'Kodok2R.aseprite',
  'Kodok3L.aseprite',
  'KodokWalkL.aseprite',
  'KodokWalkR.aseprite',
  'KodokJump.aseprite',
  'KodokJumpL.aseprite',
  'KodokJumpR.aseprite',
  'Kuduk-haphap.aseprite',
];

export const AssetShowcaseModal: React.FC<AssetShowcaseModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'3d' | 'pixel'>('3d');
  const [selectedModel, setSelectedModel] = useState(MODELS_3D[0]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const mountRef = useRef<HTMLDivElement>(null);
  const currentObjectRef = useRef<THREE.Object3D | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Update autoRotate live
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Update wireframe live
  useEffect(() => {
    if (!currentObjectRef.current) return;
    currentObjectRef.current.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => {
            if ('wireframe' in m) (m as THREE.MeshStandardMaterial).wireframe = wireframe;
          });
        } else if (mesh.material && 'wireframe' in mesh.material) {
          (mesh.material as THREE.MeshStandardMaterial).wireframe = wireframe;
        }
      }
    });
  }, [wireframe]);

  // Three.js FBX Viewer Setup & Model Loader
  useEffect(() => {
    if (!isOpen || activeTab !== '3d' || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0b1437');

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 4.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfff6d6, 1.6);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x5bf08a, 0.7);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    // Retro Grid Floor
    const grid = new THREE.GridHelper(10, 16, 0x5bf08a, 0x233876);
    scene.add(grid);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 2.5;
    controls.target.set(0, 1, 0);
    controlsRef.current = controls;

    // Load selected FBX
    let isCancelled = false;
    setLoading(true);
    setErrorMsg(null);

    const loader = new FBXLoader();
    loader.load(
      selectedModel.file,
      (fbx) => {
        if (isCancelled) return;

        // Ensure clean material & wireframe state
        fbx.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            if (!mesh.material) {
              mesh.material = new THREE.MeshStandardMaterial({
                color: 0x5bf08a,
                roughness: 0.6,
                metalness: 0.1,
              });
            }
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((m) => {
                if ('wireframe' in m) (m as THREE.MeshStandardMaterial).wireframe = wireframe;
              });
            } else if ('wireframe' in mesh.material) {
              (mesh.material as THREE.MeshStandardMaterial).wireframe = wireframe;
            }
          }
        });

        // Auto-normalize scale & center onto grid floor
        const box = new THREE.Box3().setFromObject(fbx);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.4 / maxDim;
        fbx.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(fbx);
        const center = scaledBox.getCenter(new THREE.Vector3());
        fbx.position.x -= center.x;
        fbx.position.z -= center.z;
        fbx.position.y -= scaledBox.min.y;

        scene.add(fbx);
        currentObjectRef.current = fbx;
        controls.target.set(0, (scaledBox.max.y - scaledBox.min.y) / 2, 0);
        controls.update();
        setLoading(false);
      },
      undefined,
      () => {
        if (!isCancelled) {
          setLoading(false);
          setErrorMsg('Gagal memuat model 3D ini. Coba pilih model lainnya.');
        }
      }
    );

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      currentObjectRef.current = null;
      controlsRef.current = null;
    };
  }, [isOpen, activeTab, selectedModel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#162758] pixel-panel p-5 sm:p-6 text-white max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-4 border-black">
          <div className="flex items-center gap-2.5">
            <PixelPalette size={18} />
            <h3 className="font-press text-[10px] sm:text-xs text-[#ffc933]">
              3D MODELS &amp; PIXEL ART INTERACTIVE PREVIEW
            </h3>
          </div>
          <button
            onClick={onClose}
            className="retro-btn px-2.5 py-1 bg-[#ff3b5c] text-white font-press text-[9px] font-bold"
          >
            [X] CLOSE
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-5">
          <button
            onClick={() => setActiveTab('3d')}
            className={`retro-btn px-4 py-2 font-press text-[9px] font-bold gap-2 ${
              activeTab === '3d' ? 'bg-[#ffc933] text-black' : 'bg-[#232842] text-white'
            }`}
          >
            <PixelGamepad size={13} />
            <span>3D MODELS ({MODELS_3D.length} FBX)</span>
          </button>
          <button
            onClick={() => setActiveTab('pixel')}
            className={`retro-btn px-4 py-2 font-press text-[9px] font-bold gap-2 ${
              activeTab === 'pixel' ? 'bg-[#5bf08a] text-black' : 'bg-[#232842] text-white'
            }`}
          >
            <PixelStar size={12} color={activeTab === 'pixel' ? '#000' : '#5bf08a'} />
            <span>PIXEL ART SPRITES (ASEPRITE)</span>
          </button>
        </div>

        {/* TAB 1: 3D MODEL VIEWER */}
        {activeTab === '3d' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* 3D Canvas */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="relative w-full h-[300px] sm:h-[360px] bg-[#0b1437] border-4 border-black shadow-[4px_4px_0_#000] overflow-hidden">
                <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

                {loading && (
                  <div className="absolute inset-0 bg-black/65 flex items-center justify-center font-press text-[10px] text-[#ffc933]">
                    LOADING 3D MODEL...
                  </div>
                )}

                {errorMsg && (
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-4 text-center font-press text-[9px] text-[#ff3b5c]">
                    {errorMsg}
                  </div>
                )}

                <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/80 border border-black font-press text-[8px] text-[#5bf08a]">
                  DRAG TO ROTATE • SCROLL TO ZOOM
                </div>
              </div>

              {/* Viewer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                <span className="font-press text-[9px] text-[#ffc933]">
                  MODEL: {selectedModel.name.toUpperCase()}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setAutoRotate((v) => !v)}
                    className={`px-2.5 py-1 border-2 border-black font-press text-[8px] cursor-pointer ${
                      autoRotate ? 'bg-[#5bf08a] text-black font-bold' : 'bg-[#232842] text-white'
                    }`}
                  >
                    AUTO-ROTATE: {autoRotate ? 'ON' : 'OFF'}
                  </button>
                  <button
                    onClick={() => setWireframe((v) => !v)}
                    className={`px-2.5 py-1 border-2 border-black font-press text-[8px] cursor-pointer ${
                      wireframe ? 'bg-[#ffc933] text-black font-bold' : 'bg-[#232842] text-white'
                    }`}
                  >
                    WIREFRAME: {wireframe ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            </div>

            {/* Model Selector List */}
            <div className="lg:col-span-4 bg-[#0d1842] border-3 border-black p-3 max-h-[360px] overflow-y-auto">
              <div className="font-press text-[8px] text-white/70 pb-2 mb-2 border-b-2 border-black">
                SELECT 3D ASSET (PAWN PLATOON)
              </div>
              <div className="flex flex-col gap-2">
                {MODELS_3D.map((model) => {
                  const active = selectedModel.id === model.id;
                  return (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model)}
                      className={`w-full text-left px-3 py-2 border-2 border-black font-pixel text-sm font-bold flex items-center justify-between cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#ffc933] text-black shadow-[2px_2px_0_#000]'
                          : 'bg-[#1a2963] text-white hover:bg-[#253a85]'
                      }`}
                    >
                      <span>{model.name}</span>
                      <span
                        className={`font-press text-[7px] px-1.5 py-0.5 border border-black ${
                          active ? 'bg-black text-[#ffc933]' : 'bg-black/60 text-[#5bf08a]'
                        }`}
                      >
                        {model.team}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PIXEL ART SPRITES */}
        {activeTab === 'pixel' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PIXEL_SPRITES.map((sprite) => (
                <div
                  key={sprite.name}
                  className="bg-[#0b1437] border-4 border-black p-4 shadow-[4px_4px_0_#000] flex flex-col items-center"
                >
                  <div className="w-full h-44 bg-[#182966] pixel-bg-grid border-2 border-black flex items-center justify-center p-4 mb-3">
                    <img
                      src={sprite.src}
                      alt={sprite.name}
                      className="h-32 w-auto object-contain pixelated"
                    />
                  </div>
                  <span className="font-press text-[9px] text-[#ffc933] mb-1">
                    {sprite.name.toUpperCase()}
                  </span>
                  <span className="font-pixel text-xs text-white/75">
                    Game: {sprite.game} • Source: {sprite.source}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-[#0d1842] border-3 border-black p-4">
              <div className="font-press text-[8px] text-[#5bf08a] mb-2.5">
                ASEPRITE SOURCE ANIMATION FILES ({ASEPRITE_PACK.length} FILES)
              </div>
              <div className="flex flex-wrap gap-2">
                {ASEPRITE_PACK.map((file) => (
                  <span
                    key={file}
                    className="font-press text-[8px] px-2 py-1 bg-[#162758] border-2 border-black text-white/90"
                  >
                    {file}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
