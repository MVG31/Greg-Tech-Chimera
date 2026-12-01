// [customrecipe] type=Shaped 3x3 | out=gtceu:brass_mallet | in=create:brass_ingot,minecraft:stick
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:brass_mallet', 1),
    [
      'AA ',
      'AAB',
      'AA '
    ],
    {
      A: 'create:brass_ingot',
      B: 'minecraft:stick'
    }
  )
})
