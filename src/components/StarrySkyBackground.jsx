import React, { useRef, useEffect } from 'react';

const STAR_COUNT = 200;
const STAR_MIN_SIZE = 0.5;
const STAR_MAX_SIZE = 1.2;
const TWINKLE_SPEED = 0.02;
const FACE_STAR_SIZE = 1.5;
const FACE_CENTER_X = 0.5; // as percentage of width
const FACE_CENTER_Y = 0.45; // as percentage of height
const FACE_RADIUS = 60; // px

// Coordinates for a simple face (eyes, mouth, outline)
const facePoints = [
    // Outline (circle)
    ...Array.from({ length: 40 }, (_, i) => {
        const angle = (2 * Math.PI * i) / 40;
        return {
            x: Math.cos(angle) * FACE_RADIUS,
            y: Math.sin(angle) * FACE_RADIUS,
        };
    }),
    // Left eye
    { x: -20, y: -15 },
    { x: -15, y: -15 },
    { x: -17.5, y: -10 },
    // Right eye
    { x: 20, y: -15 },
    { x: 15, y: -15 },
    { x: 17.5, y: -10 },
    // Mouth (arc)
    ...Array.from({ length: 10 }, (_, i) => {
        const angle = Math.PI * (i / 9) + Math.PI * 0.1;
        return {
            x: Math.cos(angle) * 25,
            y: Math.sin(angle) * 15 + 15,
        };
    }),
];

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createStar(width, height) {
    // Cluster some stars for bright/dim effect
    const cluster = Math.random() < 0.15;
    let x, y;
    if (cluster) {
        x = random(width * 0.2, width * 0.8);
        y = random(height * 0.2, height * 0.8);
    } else {
        x = random(0, width);
        y = random(0, height);
    }
    return {
        x,
        y,
        size: random(STAR_MIN_SIZE, STAR_MAX_SIZE),
        baseAlpha: random(0.5, 1),
        twinkle: random(0, Math.PI * 2),
        speed: random(0.005, TWINKLE_SPEED),
    };
}

const StarrySkyBackground = () => {
    const canvasRef = useRef(null);
    const starsRef = useRef([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        // Create stars
        starsRef.current = Array.from({ length: STAR_COUNT }, () => createStar(width, height));

        function drawFace() {
            const cx = width * FACE_CENTER_X;
            const cy = height * FACE_CENTER_Y;
            for (const pt of facePoints) {
                ctx.beginPath();
                ctx.arc(cx + pt.x, cy + pt.y, FACE_STAR_SIZE, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,0.95)';
                ctx.shadowColor = 'white';
                ctx.shadowBlur = 8;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            // Draw stars
            for (let star of starsRef.current) {
                star.twinkle += star.speed;
                const alpha = star.baseAlpha + Math.sin(star.twinkle) * 0.3;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${alpha})`;
                ctx.shadowColor = 'white';
                ctx.shadowBlur = star.size * 8;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
            // Draw face in center
            drawFace();
            requestAnimationFrame(animate);
        }
        animate();

        // Handle resize
        function handleResize() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            starsRef.current = Array.from({ length: STAR_COUNT }, () => createStar(width, height));
        }
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="starry-bg"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -1,
            }}
        />
    );
};

export default StarrySkyBackground;
