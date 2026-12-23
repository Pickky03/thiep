
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FireworkTrailsProps {
    count?: number;
}

const SEGMENTS = 8;
const TRAIL_LENGTH = 0.16;

export default function FireworkTrails({
    count = 100,
}: FireworkTrailsProps) {
    const linesRef = useRef<THREE.LineSegments>(null);
    const elapsed = useRef(0);

    const particles = useMemo(() => {
        const starts = new Float32Array(count * 3);
        const controls = new Float32Array(count * 3);
        const targets = new Float32Array(count * 3);
        const delays = new Float32Array(count);
        const durations = new Float32Array(count);
        const colors = new Float32Array(count * SEGMENTS * 2 * 3);

        const palette = [
            new THREE.Color("#ff1744"),
            new THREE.Color("#ff80ab"),
            new THREE.Color("#ffffff"),
        ];

        for (let i = 0; i < count; i++) {
            const index = i * 3;

            // Điểm xuất phát
            const sx = (Math.random() - 0.5) * 5;
            const sy = -5 - Math.random() * 3;
            const sz = (Math.random() - 0.5) * 2;

            // Điểm đích xung quanh trái tim
            const angle = Math.random() * Math.PI * 2;
            const radius = 1.4 + Math.random() * 0.8;

            const tx = Math.cos(angle) * radius;
            const ty = Math.sin(angle) * radius;
            const tz = (Math.random() - 0.5) * 0.7;

            starts[index] = sx;
            starts[index + 1] = sy;
            starts[index + 2] = sz;

            targets[index] = tx;
            targets[index + 1] = ty;
            targets[index + 2] = tz;

            // Điểm điều khiển đường cong
            controls[index] = (sx + tx) / 2 + (Math.random() - 0.5) * 2;
            controls[index + 1] = sy + 2.5 + Math.random() * 2;
            controls[index + 2] = (sz + tz) / 2 + (Math.random() - 0.5);

            delays[i] = Math.random() * 3;
            durations[i] = 2.5 + Math.random() * 1.5;

            const color = palette[
                Math.floor(Math.random() * palette.length)
            ];

            for (let j = 0; j < SEGMENTS * 2; j++) {
                const brightness = 0.25 + (j / (SEGMENTS * 2)) * 0.75;
                const colorIndex = (i * SEGMENTS * 2 + j) * 3;

                colors[colorIndex] = color.r * brightness;
                colors[colorIndex + 1] = color.g * brightness;
                colors[colorIndex + 2] = color.b * brightness;
            }
        }

        return { starts, controls, targets, delays, durations, colors };
    }, [count]);

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();

        const positions = new Float32Array(count * SEGMENTS * 2 * 3);

        geo.setAttribute(
            "position",
            new THREE.BufferAttribute(
                positions,
                3
            ).setUsage(THREE.DynamicDrawUsage)
        );

        geo.setAttribute(
            "color",
            new THREE.BufferAttribute(particles.colors, 3)
        );

        return geo;
    }, [count, particles]);

    useFrame((_, delta) => {
        if (!linesRef.current) return;

        elapsed.current += Math.min(delta, 0.05);

        const attribute = geometry.attributes.position as THREE.BufferAttribute;
        const positions = attribute.array as Float32Array;

        for (let i = 0; i < count; i++) {
            const index = i * 3;

            const time = elapsed.current - particles.delays[i];

            const progress = THREE.MathUtils.clamp(
                time / particles.durations[i],
                0,
                1
            );

            const start = new THREE.Vector3(
                particles.starts[index],
                particles.starts[index + 1],
                particles.starts[index + 2]
            );

            const control = new THREE.Vector3(
                particles.controls[index],
                particles.controls[index + 1],
                particles.controls[index + 2]
            );

            const target = new THREE.Vector3(
                particles.targets[index],
                particles.targets[index + 1],
                particles.targets[index + 2]
            );

            const curve = new THREE.QuadraticBezierCurve3(
                start,
                control,
                target
            );

            for (let j = 0; j < SEGMENTS; j++) {
                const head = progress - (j / SEGMENTS) * TRAIL_LENGTH;
                const tail = progress - ((j + 1) / SEGMENTS) * TRAIL_LENGTH;

                const a = curve.getPoint(THREE.MathUtils.clamp(tail, 0, 1));
                const b = curve.getPoint(THREE.MathUtils.clamp(head, 0, 1));

                const offset = (i * SEGMENTS + j) * 6;

                if (time <= 0 || progress >= 1) {
                    positions[offset] = target.x;
                    positions[offset + 1] = target.y;
                    positions[offset + 2] = target.z;

                    positions[offset + 3] = target.x;
                    positions[offset + 4] = target.y;
                    positions[offset + 5] = target.z;
                } else {
                    positions[offset] = a.x;
                    positions[offset + 1] = a.y;
                    positions[offset + 2] = a.z;

                    positions[offset + 3] = b.x;
                    positions[offset + 4] = b.y;
                    positions[offset + 5] = b.z;
                }
            }
        }

        attribute.needsUpdate = true;
    });

    return (
        <lineSegments
            ref={linesRef}
            geometry={geometry}
            frustumCulled={false}
        >
            <lineBasicMaterial
                vertexColors
                transparent
                opacity={0.85}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </lineSegments>
    );
}
