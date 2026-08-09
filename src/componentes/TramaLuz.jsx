/**
 * Trama diagonal a 18°, la misma que dibuja el haz del elemento firma.
 * Se usa para marcar huecos de layout sin foto real, en vez de un gris
 * plano o un icono genérico. `viewBoxAncho`/`viewBoxAlto` deben
 * respetar la proporción real del hueco que rellena, para que el
 * ángulo de las líneas se vea consistente en cualquier formato.
 */
export function TramaLuz({ viewBoxAncho = 100, viewBoxAlto = 66.7, lineas = 14, className }) {
  const paso = (viewBoxAncho + 40) / lineas;

  return (
    <svg
      className={className}
      preserveAspectRatio="none"
      viewBox={`0 0 ${viewBoxAncho} ${viewBoxAlto}`}
      aria-hidden="true"
    >
      {Array.from({ length: lineas }, (_, i) => (
        <line
          key={i}
          x1={-20 + i * paso}
          y1="0"
          x2={-2 + i * paso}
          y2={viewBoxAlto}
          stroke="var(--oro)"
          strokeWidth="0.6"
        />
      ))}
    </svg>
  );
}
