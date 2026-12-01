// [customrecipe] type=Shaped 3x3 | out=create:andesite_tunnel | in=create:andesite_alloy,gtceu:rubber_foil
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:andesite_tunnel', 1),
    [
      'AA ',
      'BB ',
      '   '
    ],
    {
      A: 'create:andesite_alloy',
      B: 'gtceu:rubber_foil'
    }
  )
})
