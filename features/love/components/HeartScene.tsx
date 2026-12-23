
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import HeartParticles from "./HeartParticles";
import FireworkTrails from "./FireworkTrails";
import FireworkBursts from "./FireworkBursts";
import LoveBackground from "./LoveBackground";
export default function HeartScene() {
    return (
        <div className="heart-scene">

            <Canvas
                camera={{
                    position: [0, 0, 7],
                    fov: 50,
                    near: 0.1,
                    far: 100,
                }}
                dpr={[1, 1.5]}
            >
                <color attach="background" args={["#05000c"]} />

                <ambientLight intensity={0.8} />

                <pointLight
                    position={[3, 3, 5]}
                    intensity={2}
                    color="#ff80ab"
                />

                <pointLight
                    position={[-3, -2, 3]}
                    intensity={1.5}
                    color="#ff1744"
                />

                {/* Không gian sao */}
                <Stars
                    radius={60}
                    depth={40}
                    count={1000}
                    factor={2}
                    saturation={0}
                    fade
                    speed={0.5}
                />

                {/* Trái tim Particle chính */}
                <HeartParticles count={4500} />

                {/* Vệt sáng pháo hoa */}
                <FireworkTrails count={100} />

                {/* Các vụ nổ pháo hoa nhỏ */}
                <FireworkBursts count={280} />
                <EffectComposer multisampling={4}>
                    <Bloom
                        intensity={1.5}
                        luminanceThreshold={0.15}
                        luminanceSmoothing={0.9}
                        mipmapBlur
                    />
                </EffectComposer>
                {/* Điều khiển camera */}
                <OrbitControls
                    enablePan={false}
                    enableZoom={true}
                    minDistance={4}
                    maxDistance={12}
                    // autoRotate
                    // autoRotateSpeed={0.5}
                    enableDamping
                    dampingFactor={0.05}
                />
            </Canvas>
        </div>
    );
}
