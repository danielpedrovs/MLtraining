import {
  extractDimensions,
  extractRatePerSquareMeter
} from "../domain/parser.js";

import {
  estimateLabourCost,
  formatMoney,
  getDefaultRatePerM2
} from "../domain/costLibrary.js";

export function costService(message) {
  let dims = extractDimensions(message);

  if (!dims) {
    return "Please provide dimensions (e.g. 4m x 3m)";
  }

  let width = dims.width;
  let height = dims.height || 2.4;
  let walls = dims.walls || 1;

  let area = width * height * walls;

  let rate = extractRatePerSquareMeter(message) || getDefaultRatePerM2();
  let total = estimateLabourCost(area, rate);

  return `Estimated labour cost:

area: ${area.toFixed(1)} m²  
rate: ${formatMoney(rate)} per m²  
total: ${formatMoney(total)}`;
}