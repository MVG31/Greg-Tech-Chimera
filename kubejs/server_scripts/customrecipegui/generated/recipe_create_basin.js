// [customrecipe] type=Shaped 3x3 | out=create:basin | in=gtceu:wrought_iron_ingot,#c:tools/hammer
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:basin', 1),
    [
      'ABA',
      ' A ',
      '   '
    ],
    {
      A: 'gtceu:wrought_iron_ingot',
      B: '#c:tools/hammer'
    }
  )
})
