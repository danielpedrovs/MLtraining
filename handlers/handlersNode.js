export function handlerNode(ctx, memory, handlers) {
  const fn = handlers[ctx.intent];

  if (fn) {
    ctx.response = fn(ctx.input, memory);
  } else {
    ctx.response = "I didn’t understand.";
  }

  return ctx;
}