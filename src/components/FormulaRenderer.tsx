import { useEffect, useRef } from 'react';

interface FormulaRendererProps {
  variant?: 'wvtr' | 'tensile' | 'loi' | 'quality';
}

const formulas = {
  wvtr: {
    name: 'Water Vapor Transmission Rate',
    formula: 'WVTR = k \\cdot \\frac{25}{\\tau}',
    description: 'Where k = material coefficient, τ = thickness (microns)',
    latex: String.raw`$$WVTR = 7.5 \cdot \frac{25}{\tau}\text{ g/m}^2\text{/day}$$`,
  },
  tensile: {
    name: 'Tensile Strength',
    formula: '\\sigma_{MD} = \\sigma_{base} \\cdot \\frac{\\tau}{25}',
    description: 'Machine direction tensile strength scales with thickness',
    latex: String.raw`$$\sigma_{MD} = 130 \cdot \frac{\tau}{25}\text{ MPa}$$`,
  },
  loi: {
    name: 'Limiting Oxygen Index',
    formula: 'LOI = \\frac{O_2}{O_2 + N_2} \\times 100\\%',
    description: 'FR-rated materials require LOI > 28%',
    latex: String.raw`$$LOI = \frac{O_2}{O_2 + N_2} \times 100\%$$`,
  },
  quality: {
    name: 'Quality Score',
    formula: 'Q = 0.35T + 0.35A + 0.30V',
    description: 'Weighted sum of Thickness, Adhesion, and Visual tests',
    latex: String.raw`$$Q = 0.35 \cdot T + 0.35 \cdot A + 0.30 \cdot V$$`,
  },
};

export function FormulaRenderer({ variant = 'wvtr' }: FormulaRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple LaTeX rendering using KaTeX if available, otherwise fallback to styled display
    if (typeof window !== 'undefined' && (window as any).katex) {
      const formula = formulas[variant];
      if (containerRef.current && formula) {
        (window as any).katex.render(formula.latex, containerRef.current, {
          displayMode: true,
          throwOnError: false,
        });
      }
    }
  }, [variant]);

  const formula = formulas[variant];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="formula-box">
        <span className="text-xs font-mono text-[oklch(var(--color-accent))] uppercase tracking-wider">
          Formula
        </span>
        <h4 className="text-xl font-display mt-2 mb-3">{formula.name}</h4>
        
        <div 
          ref={containerRef}
          className="py-6 text-center text-2xl font-display"
          dangerouslySetInnerHTML={{
            __html: formula.latex
              .replace(/\$\$/g, '')
              .replace(/\\cdot/g, '·')
              .replace(/\\frac/g, '<span class="inline-flex flex-col align-middle mx-1"><span class="border-t border-current"> </span><span> </span></span>')
              .replace(/\\tau/g, 'τ')
              .replace(/\\sigma/g, 'σ')
              .replace(/_{MD}/g, '<sub>MD</sub>')
              .replace(/_{2}/g, '<sub>2</sub>')
              .replace(/times/g, '×')
          }}
        />
        
        <p className="text-sm text-[oklch(var(--color-muted))] mt-3">
          {formula.description}
        </p>
      </div>

      <div className="space-y-4">
        <div className="p-4 border border-[oklch(var(--color-border-light))] rounded-lg">
          <span className="text-sm font-mono text-[oklch(var(--color-accent))]">Variable</span>
          <p className="mt-1 font-mono text-sm">
            τ (tau) = film thickness in microns
          </p>
        </div>
        
        <div className="p-4 border border-[oklch(var(--color-border-light))] rounded-lg">
          <span className="text-sm font-mono text-[oklch(var(--color-accent))]">Units</span>
          <p className="mt-1 font-mono text-sm">
            WVTR: g/m²/day · Tensile: MPa · LOI: %
          </p>
        </div>
        
        <div className="p-4 border border-[oklch(var(--color-border-light))] rounded-lg">
          <span className="text-sm font-mono text-[oklch(var(--color-accent))]">Reference</span>
          <p className="mt-1 text-sm text-[oklch(var(--color-ink-light))]">
            ASTM E96 - Standard Test Methods for Water Vapor Transmission
          </p>
        </div>
      </div>
    </div>
  );
}

// Default export with all formulas
export default function FormulaRendererAll() {
  return (
    <div className="space-y-8">
      {Object.entries(formulas).map(([key, formula]) => (
        <div key={key} className="formula-box">
          <span className="text-xs font-mono text-[oklch(var(--color-accent))] uppercase tracking-wider">
            {key}
          </span>
          <h4 className="text-lg font-display mt-2 mb-2">{formula.name}</h4>
          <code className="block py-2 font-mono text-sm">{formula.formula}</code>
          <p className="text-sm text-[oklch(var(--color-muted))] mt-2">{formula.description}</p>
        </div>
      ))}
    </div>
  );
}