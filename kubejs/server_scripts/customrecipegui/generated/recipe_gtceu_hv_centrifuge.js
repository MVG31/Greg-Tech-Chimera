// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_centrifuge | in=gtceu:good_electronic_circuit,gtceu:hv_electric_motor,gtceu:copper_single_cable,gtceu:hv_machine_hull
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_centrifuge', 1),
    [
      'ABA',
      'CDC',
      'ABA'
    ],
    {
      A: 'gtceu:good_electronic_circuit',
      B: 'gtceu:hv_electric_motor',
      C: 'gtceu:copper_single_cable',
      D: 'gtceu:hv_machine_hull'
    }
  )
})
