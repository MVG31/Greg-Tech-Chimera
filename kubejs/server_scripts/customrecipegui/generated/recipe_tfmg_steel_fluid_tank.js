// [customrecipe] type=Shaped 3x3 | out=tfmg:steel_fluid_tank | in=gtceu:steel_plate,minecraft:barrel
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:steel_fluid_tank', 1),
    [
      ' A ',
      ' B ',
      ' A '
    ],
    {
      A: 'gtceu:steel_plate',
      B: 'minecraft:barrel'
    }
  )
})
