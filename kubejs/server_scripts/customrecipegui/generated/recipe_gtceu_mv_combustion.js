// [customrecipe] type=Shaped 3x3 | out=gtceu:mv_combustion | in=gtceu:advanced_integrated_circuit,gtceu:mv_electric_piston,gtceu:mv_electric_motor,gtceu:mv_machine_hull,gtceu:small_aluminium_gear,gtceu:gold_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:mv_combustion', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:advanced_integrated_circuit',
      B: 'gtceu:mv_electric_piston',
      C: 'gtceu:mv_electric_motor',
      D: 'gtceu:mv_machine_hull',
      E: 'gtceu:small_aluminium_gear',
      F: 'gtceu:gold_single_cable'
    }
  )
})
