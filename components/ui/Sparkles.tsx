
"use client";
import React, { useEffect, useState, useRef } from "react";

// This is a simplified implementation for a particle effect.
// In a real project, a library like particles.js or ts-particles would be used.
// This is for visual demonstration purposes based on the prompt.

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;
}

interface SparklesCoreProps {
  id?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  className?: string;
  particleColor?: string;
}

export const SparklesCore: React.FC<SparklesCoreProps> = ({
  id = "sparkles-canvas",
  background = "transparent",
  minSize = 0.4,
  maxSize = 1,
  particleDensity = 100,
  className,
  particleColor = "#FFFFFF",
}) => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastTimeRef = useRef<number>(0);


  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setCanvasDimensions = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
      setWidth(width);
      setHeight(height);
    };

    setCanvasDimensions();
    window.addEventListener('resize', setCanvasDimensions);

    return () => window.removeEventListener('resize', setCanvasDimensions);
  }, []);

  useEffect(() => {
    if (width > 0 && height > 0) {
      const newSparkles: Sparkle[] = Array.from({ length: particleDensity }).map(
        (_, i) => ({
          id: i,
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * (maxSize - minSize) + minSize,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.5,
        })
      );
      setSparkles(newSparkles);
    }
  }, [width, height, particleDensity, minSize, maxSize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    
    const currentSparkles = [...sparkles];

    const render = (currentTime: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = currentTime;
      }
      const deltaTime = (currentTime - lastTimeRef.current) / 16.67; // Normalize to 60 FPS
      lastTimeRef.current = currentTime;

      ctx.clearRect(0, 0, width, height);
      
      currentSparkles.forEach((sparkle) => {
        sparkle.x += sparkle.vx * deltaTime;
        sparkle.y += sparkle.vy * deltaTime;

        // Wrap particles around screen edges
        if (sparkle.x < 0) sparkle.x = width;
        if (sparkle.x > width) sparkle.x = 0;
        if (sparkle.y < 0) sparkle.y = height;
        if (sparkle.y > height) sparkle.y = 0;

        ctx.beginPath();
        ctx.arc(sparkle.x, sparkle.y, sparkle.size, 0, 2 * Math.PI, false);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = sparkle.opacity;
        ctx.fill();
      });
      animationFrameId = window.requestAnimationFrame(render);
    };
    
    if (currentSparkles.length > 0) {
       animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [sparkles, width, height, particleColor]);

  return (
    <div className={className}>
      <canvas ref={canvasRef} id={id} style={{ backgroundColor: background }}></canvas>
    </div>
  );
};
