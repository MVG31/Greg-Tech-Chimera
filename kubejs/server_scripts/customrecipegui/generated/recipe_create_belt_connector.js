// [customrecipe] type=Shaped 3x3 | out=create:belt_connector | in=gtceu:rubber_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:belt_connector', 1),
    [
      '   ',
      'AAA',
      '   '
    ],
    {
      A: 'gtceu:rubber_plate'
    }
  )
})
