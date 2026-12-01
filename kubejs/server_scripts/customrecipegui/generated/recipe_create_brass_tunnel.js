// [customrecipe] type=Shaped 3x3 | out=create:brass_tunnel | in=create:electron_tube,create:brass_ingot,minecraft:leather
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:brass_tunnel', 1),
    [
      'A  ',
      'BB ',
      'CC '
    ],
    {
      A: 'create:electron_tube',
      B: 'create:brass_ingot',
      C: 'minecraft:leather'
    }
  )
})
