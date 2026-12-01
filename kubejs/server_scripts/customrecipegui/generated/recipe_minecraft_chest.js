// [customrecipe] type=Shaped 3x3 | out=minecraft:chest x4 | in=minecraft:oak_log
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('minecraft:chest', 4),
    [
      'AAA',
      'A A',
      'AAA'
    ],
    {
      A: 'minecraft:oak_log'
    }
  )
})
