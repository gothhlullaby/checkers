export function useFindWays(cx, cy, figureType, emit, helpers) {
  const { onTable, moveCalculate, canMove } = helpers;

  function findWays() {
    let ways = [
      {
            position: "topLeft",
            cx: cx.value - 1,
            cy: cy.value - 1,
        },
        {
            position: "topRight",
            cx: cx.value + 1,
            cy: cy.value - 1,
        },
        {
            position: "bottomLeft",
            cx: cx.value - 1,
            cy: cy.value + 1,
        },
        {
            position: "bottomRight",
            cx: cx.value + 1,
            cy: cy.value + 1,
        },
    ].filter((item) => onTable(item));

    ways = moveCalculate(ways).filter((item) => canMove(item));

    emit("showWay", {
      ways,
      current: {
        cx: cx.value,
        cy: cy.value,
        figureType: figureType.value,
      },
    });
  }

  return { findWays };
}