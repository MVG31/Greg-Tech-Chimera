// [customrecipe] type=Shaped 3x3 | out=rubberworks:rubber_block | in=gtceu:rubber_ingot
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('rubberworks:rubber_block', 1),
    [
      '   ',
      ' AA',
      ' AA'
    ],
    {
      A: 'gtceu:rubber_ingot'
    }
  )
})
