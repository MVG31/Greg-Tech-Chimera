// [customrecipe] type=Shaped 3x3 | out=gtceu:ulv_machine_hull | in=gtceu:lead_plate,gtceu:wrought_iron_plate,gtceu:red_alloy_single_cable,gtceu:ulv_machine_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:ulv_machine_hull', 1),
    [
      'ABA',
      'CDC',
      '   '
    ],
    {
      A: 'gtceu:lead_plate',
      B: 'gtceu:wrought_iron_plate',
      C: 'gtceu:red_alloy_single_cable',
      D: 'gtceu:ulv_machine_casing'
    }
  )
})
