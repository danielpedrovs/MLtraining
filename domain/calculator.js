export function calculatePaint({
  width,
  length,
  height,
  walls,
  includeCeiling
}) {
  // defaults
  width = Number(width);
  length = Number(length) || width;
  height = Number(height) || 2.4;

  if (!width || !height) {
    return {
      error: "Invalid dimensions"
    };
  }

  let wallsArea;

  if (typeof walls === "number") {
    wallsArea = width * height * walls;
  } else {
    const perimeter = 2 * (width + length);
    wallsArea = perimeter * height;
  }

  const ceilingArea = includeCeiling ? width * length : 0;

  const totalArea = wallsArea + ceilingArea;

  const coverage = 10; // m² per litre
  const litresPerCoat = totalArea / coverage;

  return {
    wallsArea,
    ceilingArea,
    totalArea,
    litresPerCoat
  };
}