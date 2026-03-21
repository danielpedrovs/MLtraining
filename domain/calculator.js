export function calculatePaint({
  width,
  length,
  height,
  walls,
  includeCeiling = true
}) {

  // 🔹 normalize inputs
  width = Number(width);
  length = Number(length) || width;
  height = Number(height) || 2.4;

  if (!width || !height) {
    return { error: "Invalid dimensions" };
  }

  // 🔹 calculate wall area (supports custom walls)
  let wallArea;

  if (typeof walls === "number") {
    wallArea = width * height * walls;
  } else {
    const perimeter = 2 * (width + length);
    wallArea = perimeter * height;
  }

  // 🔹 ceiling
  const ceilingArea = includeCeiling ? width * length : 0;

  // 🔹 total
  const totalArea = wallArea + ceilingArea;

  // 🔹 paint calculation
  const coverage = 10; // m² per litre
  const litresPerCoat = totalArea / coverage;

  return {
    wallArea,
    ceilingArea,
    totalArea,
    litresPerCoat
  };
}