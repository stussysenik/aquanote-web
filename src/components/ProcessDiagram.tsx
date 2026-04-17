import { useEffect, useRef } from 'react';

const steps = [
  { id: 1, name: 'Resin', description: 'Polymer feedstock' },
  { id: 2, name: 'Extrusion', description: 'Melt & cast film' },
  { id: 3, name: 'Orientation', description: 'Biaxial stretch' },
  { id: 4, name: 'Corona', description: 'Surface treatment' },
  { id: 5, name: 'Adhesive', description: 'Precision coating' },
  { id: 6, name: 'Coating', description: 'UV/FR layer' },
  { id: 7, name: 'Cut & Pack', description: 'Die & package' },
];

export function ProcessDiagram() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    const usableWidth = width - padding * 2;
    const stepSpacing = usableWidth / (steps.length - 1);

    // Clear canvas
    ctx.fillStyle = '#0d1f35';
    ctx.fillRect(0, 0, width, height);

    // Draw connecting line with gradient
    const gradient = ctx.createLinearGradient(padding, height / 2, width - padding, height / 2);
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
    gradient.addColorStop(0.5, 'rgba(127, 236, 173, 0.6)');
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0.3)');

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(padding, height / 2);

    // Wavy line
    for (let i = 0; i <= usableWidth; i += 5) {
      const y = height / 2 + Math.sin((i / usableWidth) * Math.PI * 2) * 15;
      ctx.lineTo(padding + i, y);
    }
    ctx.stroke();

    // Draw nodes and labels
    steps.forEach((step, index) => {
      const x = padding + index * stepSpacing;
      const y = height / 2 + Math.sin((index / (steps.length - 1)) * Math.PI * 2) * 15;

      // Node glow
      const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, 30);
      glowGradient.addColorStop(0, 'rgba(0, 212, 255, 0.4)');
      glowGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fill();

      // Node circle
      ctx.fillStyle = '#0a1628';
      ctx.strokeStyle = '#00d4ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Step number
      ctx.fillStyle = '#f7f4ed';
      ctx.font = 'bold 14px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(step.id.toString(), x, y);

      // Step name above
      ctx.fillStyle = '#f7f4ed';
      ctx.font = '12px "DM Sans", sans-serif';
      ctx.fillText(step.name, x, y - 40);

      // Step description below
      ctx.fillStyle = 'rgba(247, 244, 237, 0.6)';
      ctx.font = '10px "DM Sans", sans-serif';
      ctx.fillText(step.description, x, y + 40);
    });

    // Title
    ctx.fillStyle = 'rgba(247, 244, 237, 0.8)';
    ctx.font = '14px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Manufacturing Process Flow', width / 2, 30);

  }, []);

  return (
    <div className="rounded-xl overflow-hidden border border-[oklch(var(--color-border-light))]">
      <canvas
        ref={canvasRef}
        width={900}
        height={200}
        className="w-full"
      />
    </div>
  );
}