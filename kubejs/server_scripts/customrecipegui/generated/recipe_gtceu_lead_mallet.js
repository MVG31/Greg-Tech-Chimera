// [customrecipe] type=Shaped 3x3 | out=gtceu:lead_mallet | in=gtceu:lead_ingot,minecraft:stick
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:lead_mallet', 1),
    [
      'AA ',
      'AAB',
      'AA '
    ],
    {
      A: 'gtceu:lead_ingot',
      B: 'minecraft:stick'
    }
  )
})
