// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_electric_furnace | in=gtceu:good_electronic_circuit,gtceu:cupronickel_double_wire,gtceu:hv_machine_hull,gtceu:copper_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_electric_furnace', 1),
    [
      'ABA',
      'BCB',
      'DBD'
    ],
    {
      A: 'gtceu:good_electronic_circuit',
      B: 'gtceu:cupronickel_double_wire',
      C: 'gtceu:hv_machine_hull',
      D: 'gtceu:copper_single_cable'
    }
  )
})
