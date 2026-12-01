// [customrecipe] type=Shaped 3x3 | out=gtceu:mv_bender | in=gtceu:mv_electric_piston,gtceu:aluminium_plate,gtceu:advanced_integrated_circuit,gtceu:mv_machine_hull,gtceu:mv_electric_motor,gtceu:gold_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:mv_bender', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:mv_electric_piston',
      B: 'gtceu:aluminium_plate',
      C: 'gtceu:advanced_integrated_circuit',
      D: 'gtceu:mv_machine_hull',
      E: 'gtceu:mv_electric_motor',
      F: 'gtceu:gold_single_cable'
    }
  )
})
