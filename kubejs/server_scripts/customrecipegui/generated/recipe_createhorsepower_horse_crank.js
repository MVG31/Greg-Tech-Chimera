// [customrecipe] type=Shaped 3x3 | out=createhorsepower:horse_crank | in=#c:fences,gtceu:wood_gear,minecraft:stone
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('createhorsepower:horse_crank', 1),
    [
      ' A ',
      ' B ',
      'CCC'
    ],
    {
      A: '#c:fences',
      B: 'gtceu:wood_gear',
      C: 'minecraft:stone'
    }
  )
})
