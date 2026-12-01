// [customrecipe] type=Shaped 3x3 | out=create:mechanical_press | in=create:shaft,create:andesite_casing,gtceu:double_wrought_iron_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:mechanical_press', 1),
    [
      ' A ',
      ' B ',
      ' C '
    ],
    {
      A: 'create:shaft',
      B: 'create:andesite_casing',
      C: 'gtceu:double_wrought_iron_plate'
    }
  )
})
