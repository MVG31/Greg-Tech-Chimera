// [customrecipe] type=Shaped 3x3 | out=minecraft:mud x8 | in=minecraft:dirt,minecraft:water_bucket
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('minecraft:mud', 8),
    [
      'AAA',
      'ABA',
      'AAA'
    ],
    {
      A: 'minecraft:dirt',
      B: 'minecraft:water_bucket'
    }
  )
})
