import { responses } from "../data/responses.js";
import { knowledge } from "../data/knowledge.js";

import { costService } from "../services/costServices.js";
import { paintService } from "../services/paintServices.js";
import { problemService } from "../services/problemservices.js";
import { unknownService } from "../services/unkownServices.js";

import { handleColourFlow } from "../core/colourflow/colourflow.js";


export const handlers = {

  greeting: () => responses.greeting,

  colour_suggestion: (message) => handleColourFlow(message),

  paintQuantity: (message) => paintService(message),

  costEstimate: (message) => costService(message),

  timeEstimate: () => responses.timeEstimate,

  peelingPaint: () => responses.peelingPaint,

  crackRepair: () => problemService("crack"),

  smallTalk: () => knowledge.smallTalk.response,

  thanks: () => knowledge.thanks.response,

  goodbye: () => knowledge.goodbye.response,
  
paintQuantity_yes: () => {
  return "Great, including ceiling. Calculating total area...";
},

paintQuantity_no: () => {
  return "Alright, excluding ceiling. Calculating walls only...";
},

  unknown: (message) => unknownService(message)
};

