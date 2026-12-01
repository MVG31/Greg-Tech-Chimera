// [customrecipe] type=Shaped 3x3 | out=morered:red_alloy_wire x12 | in=gtceu:red_alloy_ingot
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('morered:red_alloy_wire', 12),
    [
      '   ',
      'AAA',
      '   '
    ],
    {
      A: 'gtceu:red_alloy_ingot'
    }
  )
})
