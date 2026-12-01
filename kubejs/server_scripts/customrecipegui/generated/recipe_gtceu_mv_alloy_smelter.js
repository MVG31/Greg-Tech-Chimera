// [customrecipe] type=Shaped 3x3 | out=gtceu:mv_alloy_smelter | in=gtceu:advanced_integrated_circuit,gtceu:kanthal_quadruple_wire,gtceu:mv_machine_hull,gtceu:gold_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:mv_alloy_smelter', 1),
    [
      'ABA',
      'BCB',
      'DBD'
    ],
    {
      A: 'gtceu:advanced_integrated_circuit',
      B: 'gtceu:kanthal_quadruple_wire',
      C: 'gtceu:mv_machine_hull',
      D: 'gtceu:gold_single_cable'
    }
  )
})
