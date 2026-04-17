import { useEffect, useRef, useState } from 'react';

interface MaterialProperties {
  thickness: number;
  density: number;
  tensile: number;
  wvtr: number;
  maxTemp: number;
}

const materials = {
  bopp: { thickness: 80, density: 0.905, tensile: 130, wvtr: 7.5, maxTemp: 100 },
  pet: { thickness: 120, density: 1.38, tensile: 220, wvtr: 3.5, maxTemp: 150 },
  frpet: { thickness: 150, density: 1.35, tensile: 200, wvtr: 4.0, maxTemp: 120 },
};

export function MaterialViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<keyof typeof materials>('bopp');
  const [isWebGPUSupported, setIsWebGPUSupported] = useState(true);

  useEffect(() => {
    // Check WebGPU support
    if (!navigator.gpu) {
      setIsWebGPUSupported(false);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const material = materials[selectedMaterial];
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#0a1628';
    ctx.fillRect(0, 0, width, height);

    // Draw molecular structure visualization
    const moleculeCount = Math.floor(material.thickness / 10);
    const centerX = width / 2;
    const centerY = height / 2;

    // Draw polymer chains
    for (let i = 0; i < moleculeCount; i++) {
      const angle = (i / moleculeCount) * Math.PI * 2;
      const radius = 30 + Math.sin(i * 0.5) * 20;
      
      ctx.beginPath();
      ctx.strokeStyle = `rgba(0, 212, 255, ${0.3 + (i / moleculeCount) * 0.4})`;
      ctx.lineWidth = 2;
      
      // Draw wavy polymer chain
      for (let x = 0; x < width; x += 5) {
        const y = centerY + Math.sin((x / width) * Math.PI * 4 + i) * (20 + Math.sin(i) * 10);
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Draw nodes
      for (let j = 0; j < 8; j++) {
        const nodeX = (j / 7) * width;
        const nodeY = centerY + Math.sin((nodeX / width) * Math.PI * 4 + i) * (20 + Math.sin(i) * 10);
        
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 4, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#00d4ff' : '#7fecad';
        ctx.fill();
      }
    }

    // Draw cross-section indicator
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(40, 40);
    ctx.lineTo(40, height - 40);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw thickness label
    ctx.fillStyle = '#f7f4ed';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText(`${material.thickness}μm`, 50, height / 2);

    // Draw legend
    ctx.font = '12px "DM Sans", sans-serif';
    ctx.fillStyle = 'rgba(247, 244, 237, 0.7)';
    ctx.fillText('● Polymer backbone', 20, height - 30);
    ctx.fillStyle = '#00d4ff';
    ctx.fillText('●', 130, height - 30);
    ctx.fillStyle = '#7fecad';
    ctx.fillText('● Cross-link', 160, height - 30);

  }, [selectedMaterial]);

  return (
    <div className="rounded-xl overflow-hidden border border-[oklch(var(--color-border-light))]">
      <div className="flex gap-2 p-3 bg-[oklch(var(--color-ink))] border-b border-[oklch(var(--color-border))]">
        {Object.entries(materials).map(([key, mat]) => (
          <button
            key={key}
            onClick={() => setSelectedMaterial(key as keyof typeof materials)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedMaterial === key
                ? 'bg-[oklch(var(--color-accent))] text-[oklch(var(--color-ink))]'
                : 'text-[oklch(var(--color-paper))] hover:bg-[oklch(var(--color-border))]'
            }`}
          >
            {key === 'bopp' && 'BOPP'}
            {key === 'pet' && 'PET'}
            {key === 'frpet' && 'FR-PET'}
          </button>
        ))}
      </div>
      
      <canvas
        ref={canvasRef}
        width={800}
        height={300}
        className="w-full"
        style={{ imageRendering: 'pixelated' }}
      />
      
      {!isWebGPUSupported && (
        <div className="p-3 bg-[oklch(var(--color-warning))]/10 text-[oklch(var(--color-warning))] text-sm">
          WebGPU not available. Using Canvas 2D fallback.
        </div>
      )}
    </div>
  );
}