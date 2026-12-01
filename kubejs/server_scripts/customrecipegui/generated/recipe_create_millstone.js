// [customrecipe] type=Shaped 3x3 | out=create:millstone | in=#minecraft:planks,gtceu:wood_gear,minecraft:stone,create:copper_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:millstone', 1),
    [
      ' A ',
      ' B ',
      'CDC'
    ],
    {
      A: '#minecraft:planks',
      B: 'gtceu:wood_gear',
      C: 'minecraft:stone',
      D: 'create:copper_casing'
    }
  )
})
