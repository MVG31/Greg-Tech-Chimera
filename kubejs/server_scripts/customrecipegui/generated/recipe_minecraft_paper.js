// [customrecipe] type=Shaped 3x3 | out=minecraft:paper x2 | in=minecraft:water_bucket,#c:tools/mallet,farmersdelight:tree_bark
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('minecraft:paper', 2),
    [
      'AB ',
      'CCC',
      '   '
    ],
    {
      A: 'minecraft:water_bucket',
      B: '#c:tools/mallet',
      C: 'farmersdelight:tree_bark'
    }
  )
})
