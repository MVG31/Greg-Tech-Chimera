// [customrecipe] type=Shaped 3x3 | out=morered:redwire_post_plate | in=minecraft:iron_ingot,gtceu:red_alloy_ingot,morered:stone_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('morered:redwire_post_plate', 1),
    [
      ' A ',
      ' B ',
      'CCC'
    ],
    {
      A: 'minecraft:iron_ingot',
      B: 'gtceu:red_alloy_ingot',
      C: 'morered:stone_plate'
    }
  )
})
