// [customrecipe] type=Shaped 3x3 | out=fluidlogistics:copper_bucket | in=gtceu:copper_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('fluidlogistics:copper_bucket', 1),
    [
      '   ',
      'A A',
      ' A '
    ],
    {
      A: 'gtceu:copper_plate'
    }
  )
})
