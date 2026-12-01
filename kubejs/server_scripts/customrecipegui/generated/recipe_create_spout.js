// [customrecipe] type=Shaped 3x3 | out=create:spout | in=create:copper_casing,gtceu:rubber_foil
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:spout', 1),
    [
      ' A ',
      ' B ',
      '   '
    ],
    {
      A: 'create:copper_casing',
      B: 'gtceu:rubber_foil'
    }
  )
})
