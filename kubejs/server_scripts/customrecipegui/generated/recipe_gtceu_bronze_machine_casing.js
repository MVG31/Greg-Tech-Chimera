// [customrecipe] type=Shaped 3x3 | out=gtceu:bronze_machine_casing | in=gtceu:bronze_ingot,#c:tools/hammer
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:bronze_machine_casing', 1),
    [
      ' A ',
      'ABA',
      ' A '
    ],
    {
      A: 'gtceu:bronze_ingot',
      B: '#c:tools/hammer'
    }
  )
})
