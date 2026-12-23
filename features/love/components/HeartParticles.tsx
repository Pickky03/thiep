
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeartParticlesProps {
    count?: number;
}

export default function HeartParticles({
    count = 4500,
}: HeartParticlesProps) {
    const pointsRef = useRef<THREE.Points>(null);

    // Tạo dữ liệu cho tất cả Particle
    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const starts = new Float32Array(count * 3);
        const targets = new Float32Array(count * 3);
        const controls = new Float32Array(count * 3);
        const delays = new Float32Array(count);
        const durations = new Float32Array(count);
        const phases = new Float32Array(count);

        const colors = new Float32Array(count * 3);

        const pink = new THREE.Color("#ff1744");
        const lightPink = new THREE.Color("#ff80ab");
        const white = new THREE.Color("#ffffff");

        let created = 0;

        while (created < count) {
            // Tạo hình trái tim bằng phương trình implicit
            const x = (Math.random() * 2 - 1) * 1.35;
            const y = (Math.random() * 2 - 1) * 1.35;

            const heart =
                Math.pow(x * x + y * y - 1, 3) -
                x * x * Math.pow(y, 3);

            if (heart > 0) continue;

            // Tạo độ dày 3D cho trái tim
            const distance = Math.min(1, (x * x + y * y) / 3);

            const depth =
                (Math.random() * 2 - 1) *
                0.48 *
                Math.sqrt(Math.max(0, 1 - distance));

            const index = created * 3;

            // Điểm bắt đầu ở phía dưới màn hình
            const startX = (Math.random() - 0.5) * 6;
            const startY = -5 - Math.random() * 3;
            const startZ = (Math.random() - 0.5) * 3;

            // Điểm kết thúc trong trái tim
            const targetX = x * 1.35;
            const targetY = y * 1.35;
            const targetZ = depth;

            // Điểm điều khiển tạo đường bay cong
            const controlX =
                (startX + targetX) / 2 +
                (Math.random() - 0.5) * 2;

            const controlY =
                startY + 2.5 + Math.random() * 2;

            const controlZ =
                (startZ + targetZ) / 2 +
                (Math.random() - 0.5) * 2;

            starts[index] = startX;
            starts[index + 1] = startY;
            starts[index + 2] = startZ;

            targets[index] = targetX;
            targets[index + 1] = targetY;
            targets[index + 2] = targetZ;

            controls[index] = controlX;
            controls[index + 1] = controlY;
            controls[index + 2] = controlZ;

            // Ban đầu hạt nằm tại điểm xuất phát
            positions[index] = startX;
            positions[index + 1] = startY;
            positions[index + 2] = startZ;

            // Mỗi hạt có thời gian xuất phát riêng
            delays[created] = Math.random() * 2.5;

            // Thời gian bay
            durations[created] = 2.8 + Math.random() * 1.5;

            // Pha dao động riêng
            phases[created] = Math.random() * Math.PI * 2;

            // Phối màu đỏ, hồng và trắng
            const color = pink.clone().lerp(
                lightPink,
                Math.random()
            );

            if (Math.random() > 0.92) {
                color.lerp(white, 0.7);
            }

            colors[index] = color.r;
            colors[index + 1] = color.g;
            colors[index + 2] = color.b;

            created++;
        }

        return {
            positions,
            starts,
            targets,
            controls,
            delays,
            durations,
            phases,
            colors,
        };
    }, [count]);

    // Tạo BufferGeometry
    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();

        geo.setAttribute(
            "position",
            new THREE.BufferAttribute(
                particles.positions.slice(),
                3
            ).setUsage(THREE.DynamicDrawUsage)
        );

        geo.setAttribute(
            "color",
            new THREE.BufferAttribute(
                particles.colors,
                3
            )
        );

        return geo;
    }, [particles]);

    const elapsed = useRef(0);

    // Animation từng frame
    useFrame((_, delta) => {
        if (!pointsRef.current) return;

        elapsed.current += Math.min(delta, 0.05);

        const positionAttribute = pointsRef.current.geometry
            .attributes.position as THREE.BufferAttribute;

        const positions = positionAttribute.array as Float32Array;

        for (let i = 0; i < count; i++) {
            const index = i * 3;

            const localTime =
                elapsed.current - particles.delays[i];

            const rawProgress = THREE.MathUtils.clamp(
                localTime / particles.durations[i],
                0,
                1
            );

            // Ease-out: hạt giảm tốc khi đến trái tim
            const progress =
                1 - Math.pow(1 - rawProgress, 3);

            // Quadratic Bezier: tạo đường bay cong
            const inverse = 1 - progress;

            const startX = particles.starts[index];
            const startY = particles.starts[index + 1];
            const startZ = particles.starts[index + 2];

            const controlX = particles.controls[index];
            const controlY = particles.controls[index + 1];
            const controlZ = particles.controls[index + 2];

            const targetX = particles.targets[index];
            const targetY = particles.targets[index + 1];
            const targetZ = particles.targets[index + 2];

            const curveX =
                inverse * inverse * startX +
                2 * inverse * progress * controlX +
                progress * progress * targetX;

            const curveY =
                inverse * inverse * startY +
                2 * inverse * progress * controlY +
                progress * progress * targetY;

            const curveZ =
                inverse * inverse * startZ +
                2 * inverse * progress * controlZ +
                progress * progress * targetZ;

            // Lấp lánh nhẹ sau khi hội tụ
            const arrived = rawProgress >= 1;

            const wave =
                elapsed.current * 2.5 +
                particles.phases[i];

            const sparkle = arrived
                ? Math.sin(wave) * 0.012
                : 0;

            positions[index] = curveX + sparkle;
            positions[index + 1] = curveY + sparkle;
            positions[index + 2] = curveZ;
        }

        positionAttribute.needsUpdate = true;
    });

    return (
        <points
            ref={pointsRef}
            geometry={geometry}
            frustumCulled={false}
        >
            <pointsMaterial
                size={0.045}
                vertexColors
                transparent
                opacity={0.95}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}
