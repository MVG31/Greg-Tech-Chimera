// [customrecipe] type=Shaped 3x3 | out=gtceu:steel_machine_casing | in=gtceu:steel_ingot,#c:tools/hammer
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:steel_machine_casing', 1),
    [
      ' A ',
      'ABA',
      ' A '
    ],
    {
      A: 'gtceu:steel_ingot',
      B: '#c:tools/hammer'
    }
  )
})
