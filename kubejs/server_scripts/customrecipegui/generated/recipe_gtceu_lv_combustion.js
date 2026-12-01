// [customrecipe] type=Shaped 3x3 | out=gtceu:lv_combustion | in=gtceu:basic_electronic_circuit,gtceu:lv_electric_piston,gtceu:lv_electric_motor,gtceu:lv_machine_hull,gtceu:small_steel_gear,gtceu:tin_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:lv_combustion', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:basic_electronic_circuit',
      B: 'gtceu:lv_electric_piston',
      C: 'gtceu:lv_electric_motor',
      D: 'gtceu:lv_machine_hull',
      E: 'gtceu:small_steel_gear',
      F: 'gtceu:tin_single_cable'
    }
  )
})
