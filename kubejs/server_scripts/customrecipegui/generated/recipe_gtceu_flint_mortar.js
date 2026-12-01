// [customrecipe] type=Shaped 3x3 | out=gtceu:flint_mortar | in=minecraft:flint,minecraft:cobblestone
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:flint_mortar', 1),
    [
      ' A ',
      ' B ',
      '   '
    ],
    {
      A: 'minecraft:flint',
      B: 'minecraft:cobblestone'
    }
  )
})
