// [customrecipe] type=Shaped 3x3 | out=morered:redwire_post | in=minecraft:iron_ingot,gtceu:red_alloy_ingot
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('morered:redwire_post', 1),
    [
      ' A ',
      ' B ',
      '   '
    ],
    {
      A: 'minecraft:iron_ingot',
      B: 'gtceu:red_alloy_ingot'
    }
  )
})
