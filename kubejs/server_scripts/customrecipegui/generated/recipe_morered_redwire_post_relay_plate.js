// [customrecipe] type=Shaped 3x3 | out=morered:redwire_post_relay_plate | in=minecraft:iron_ingot,minecraft:redstone,gtceu:red_alloy_ingot,morered:stone_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('morered:redwire_post_relay_plate', 1),
    [
      ' A ',
      'BCB',
      'DDD'
    ],
    {
      A: 'minecraft:iron_ingot',
      B: 'minecraft:redstone',
      C: 'gtceu:red_alloy_ingot',
      D: 'morered:stone_plate'
    }
  )
})
