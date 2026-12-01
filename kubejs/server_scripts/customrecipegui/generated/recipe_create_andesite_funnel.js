// [customrecipe] type=Shaped 3x3 | out=create:andesite_funnel | in=create:electron_tube,create:brass_ingot,gtceu:rubber_foil
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:andesite_funnel', 1),
    [
      ' A ',
      ' B ',
      ' C '
    ],
    {
      A: 'create:electron_tube',
      B: 'create:brass_ingot',
      C: 'gtceu:rubber_foil'
    }
  )
})
