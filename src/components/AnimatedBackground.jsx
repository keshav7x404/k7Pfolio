import React, { useRef, useEffect } from 'react';

const PARTICLE_COUNT = 80;
const PARTICLE_SIZE = 2;
const PARTICLE_SPEED = 0.5;

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createParticle(width, height) {
    return {
        x: random(0, width),
        y: random(0, height),
        vx: random(-PARTICLE_SPEED, PARTICLE_SPEED),
        vy: random(-PARTICLE_SPEED, PARTICLE_SPEED),
    };
}

const AnimatedBackground = () => {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        // Create particles
        particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => createParticle(width, height));

        function animate() {
            ctx.clearRect(0, 0, width, height);
            for (let p of particlesRef.current) {
                p.x += p.vx;
                p.y += p.vy;
                // Wrap around screen
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, PARTICLE_SIZE, 0, Math.PI * 2);
                ctx.fillStyle = 'white';
                ctx.fill();
            }
            requestAnimationFrame(animate);
        }
        animate();

        // Handle resize
        function handleResize() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => createParticle(width, height));
        }
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -1,
                background: 'black',
            }}
        />
    );
};

export default AnimatedBackground;
