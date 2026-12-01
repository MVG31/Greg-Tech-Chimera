// [customrecipe] type=Shaped 3x3 | out=gtceu:mv_centrifuge | in=gtceu:advanced_integrated_circuit,gtceu:mv_electric_motor,gtceu:gold_single_cable,gtceu:mv_machine_hull
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:mv_centrifuge', 1),
    [
      'ABA',
      'CDC',
      'ABA'
    ],
    {
      A: 'gtceu:advanced_integrated_circuit',
      B: 'gtceu:mv_electric_motor',
      C: 'gtceu:gold_single_cable',
      D: 'gtceu:mv_machine_hull'
    }
  )
})
