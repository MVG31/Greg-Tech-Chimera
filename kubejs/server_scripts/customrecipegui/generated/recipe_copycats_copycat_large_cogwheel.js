// [customrecipe] type=Shaped 3x3 | out=copycats:copycat_large_cogwheel | in=create:large_cogwheel,create:zinc_nugget
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('copycats:copycat_large_cogwheel', 1),
    [
      'ABB',
      'B  ',
      '   '
    ],
    {
      A: 'create:large_cogwheel',
      B: 'create:zinc_nugget'
    }
  )
})
