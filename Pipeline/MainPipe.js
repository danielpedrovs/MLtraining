function brain(rawInput) {
  const clean = inputLayer(rawInput);

  const { triggers } = processingLayer(clean);

  const scores = thinkingLayer(triggers);

  const response = outputLayer(scores);

  return response;
}