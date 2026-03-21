import { knowledge } from "../data/knowledge.js";
import { costService } from "../services/costServices.js";
import { paintService } from "../services/paintServices.js";
import { problemService } from "../services/problemservices.js";
import { unknownService } from "../services/unkownServices.js";
import { buildResponse } from "../brain/language/responsebuilder.js";
import { handleColourFlow } from "../core/colourflow/colourflow.js";


export const handlers = {

    greeting: () => buildResponse(knowledge.greeting.responses),

  smallTalk: () => buildResponse(knowledge.smallTalk.responses),

  thanks: () => buildResponse(knowledge.thanks.responses),

  goodbye: () => buildResponse(knowledge.goodbye.responses),

   colourAdvice: (ctx) => handleColourFlow(ctx.input.original),

  paintQuantity: (ctx) => paintService(ctx),

  costEstimate: (ctx) => costService(ctx),

 timeEstimate: () => 
  knowledge.timeEstimate.responses.result,

  peelingPaint: () => responses.peelingPaint,

  crackRepair: () => problemService("crack"),

  
paintQuantity_yes: () => {
  return "Great, including ceiling. Calculating total area...";
},

paintQuantity_no: () => {
  return "Alright, excluding ceiling. Calculating walls only...";
},
unknown: () => {
    const part1 = buildResponse(knowledge.unknown.responses);
    const part2 = buildResponse(knowledge.unknown.help);
    return `${part1} ${part2}`;
  }
};

