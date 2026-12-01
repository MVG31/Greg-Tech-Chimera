// [customrecipe] type=Shaped 3x3 | out=gtceu:fluid_filter | in=gtceu:lead_plate,gtceu:iron_plate,gtceu:double_cobalt_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:fluid_filter', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:lead_plate',
      B: 'gtceu:iron_plate',
      C: 'gtceu:double_cobalt_plate'
    }
  )
})
