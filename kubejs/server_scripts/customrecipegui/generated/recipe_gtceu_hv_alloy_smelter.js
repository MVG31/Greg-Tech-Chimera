// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_alloy_smelter | in=gtceu:good_electronic_circuit,gtceu:cupronickel_quadruple_wire,gtceu:hv_machine_hull,gtceu:copper_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_alloy_smelter', 1),
    [
      'ABA',
      'BCB',
      'DBD'
    ],
    {
      A: 'gtceu:good_electronic_circuit',
      B: 'gtceu:cupronickel_quadruple_wire',
      C: 'gtceu:hv_machine_hull',
      D: 'gtceu:copper_single_cable'
    }
  )
})
