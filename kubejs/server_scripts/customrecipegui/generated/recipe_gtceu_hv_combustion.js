// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_combustion | in=gtceu:good_electronic_circuit,gtceu:hv_electric_piston,gtceu:hv_electric_motor,gtceu:hv_machine_hull,gtceu:small_stainless_steel_gear,gtceu:copper_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_combustion', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:good_electronic_circuit',
      B: 'gtceu:hv_electric_piston',
      C: 'gtceu:hv_electric_motor',
      D: 'gtceu:hv_machine_hull',
      E: 'gtceu:small_stainless_steel_gear',
      F: 'gtceu:copper_single_cable'
    }
  )
})
