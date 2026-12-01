// [customrecipe] type=Shaped 3x3 | out=create:large_water_wheel | in=gtceu:treated_wood_planks,gtceu:wrought_iron_plate,create:water_wheel
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:large_water_wheel', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:treated_wood_planks',
      B: 'gtceu:wrought_iron_plate',
      C: 'create:water_wheel'
    }
  )
})
