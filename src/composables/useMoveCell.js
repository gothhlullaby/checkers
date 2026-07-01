export function useMoveCell(cx, cy, figureType, emit) {
  function moveChecker() {
    emit("moveChecker", {
      cx: cx.value,
      cy: cy.value,
      figureType: figureType.value,
    });
  }

  return { moveChecker };
}