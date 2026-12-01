// [customrecipe] type=Shaped 3x3 | out=gtceu:item_filter | in=gtceu:lead_plate,gtceu:copper_plate,gtceu:double_iron_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:item_filter', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:lead_plate',
      B: 'gtceu:copper_plate',
      C: 'gtceu:double_iron_plate'
    }
  )
})
