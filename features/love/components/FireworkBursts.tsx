
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FireworkBurstsProps {
    count?: number;
}

const PARTICLES_PER_BURST = 35;
const BURST_COUNT = 8;

export default function FireworkBursts({
    count = BURST_COUNT * PARTICLES_PER_BURST,
}: FireworkBurstsProps) {
    const pointsRef = useRef<THREE.Points>(null);
    const elapsed = useRef(0);

    const data = useMemo(() => {
        const centers = new Float32Array(count * 3);
        const directions = new Float32Array(count * 3);
        const speeds = new Float32Array(count);
        const phases = new Float32Array(count);
        const colors = new Float32Array(count * 3);

        const palette = [
            new THREE.Color("#ff1744"),
            new THREE.Color("#ff80ab"),
            new THREE.Color("#ffffff"),
            new THREE.Color("#ffccdd"),
        ];

        for (let i = 0; i < count; i++) {
            const burstIndex = Math.floor(i / PARTICLES_PER_BURST);
            const index = i * 3;

            const angle =
                (burstIndex / BURST_COUNT) * Math.PI * 2;

            const radius = 1.5 + Math.random() * 0.7;

            centers[index] = Math.cos(angle) * radius;
            centers[index + 1] =
                Math.sin(angle) * radius * 0.8;
            centers[index + 2] =
                (Math.random() - 0.5) * 0.8;

            // Hướng nổ ngẫu nhiên trong không gian 3D
            const direction = new THREE.Vector3(
                Math.random() * 2 - 1,
                Math.random() * 2 - 1,
                Math.random() * 2 - 1
            ).normalize();

            directions[index] = direction.x;
            directions[index + 1] = direction.y;
            directions[index + 2] = direction.z;

            speeds[i] = 0.5 + Math.random() * 1.2;

            phases[i] =
                (burstIndex / BURST_COUNT) * 4.5 +
                Math.random() * 0.25;

            const color =
                palette[Math.floor(Math.random() * palette.length)];

            colors[index] = color.r;
            colors[index + 1] = color.g;
            colors[index + 2] = color.b;
        }

        return { centers, directions, speeds, phases, colors };
    }, [count]);

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();

        const positions = new Float32Array(count * 3);

        geo.setAttribute(
            "position",
            new THREE.BufferAttribute(
                positions,
                3
            ).setUsage(THREE.DynamicDrawUsage)
        );

        geo.setAttribute(
            "color",
            new THREE.BufferAttribute(data.colors, 3)
        );

        return geo;
    }, [count, data]);

    useFrame((_, delta) => {
        if (!pointsRef.current) return;

        elapsed.current += Math.min(delta, 0.05);

        const attribute = geometry.attributes.position as THREE.BufferAttribute;
        const positions = attribute.array as Float32Array;

        for (let i = 0; i < count; i++) {
            const index = i * 3;

            const age =
                (elapsed.current + data.phases[i]) % 4.5;

            const active = age < 1.3;

            if (!active) {
                positions[index] = 100;
                positions[index + 1] = 100;
                positions[index + 2] = 100;
                continue;
            }

            const distance = data.speeds[i] * age;

            // Mô phỏng vụ nổ và trọng lực
            positions[index] =
                data.centers[index] +
                data.directions[index] * distance;

            positions[index + 1] =
                data.centers[index + 1] +
                data.directions[index + 1] * distance -
                0.35 * age * age;

            positions[index + 2] =
                data.centers[index + 2] +
                data.directions[index + 2] * distance;
        }

        attribute.needsUpdate = true;
    });

    return (
        <points
            ref={pointsRef}
            geometry={geometry}
            frustumCulled={false}
        >
            <pointsMaterial
                vertexColors
                size={0.055}
                transparent
                opacity={0.95}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}
