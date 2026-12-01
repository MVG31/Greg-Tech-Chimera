// [customrecipe] type=Shaped 3x3 | out=create:water_wheel | in=gtceu:treated_wood_planks,gtceu:bronze_rod,create:shaft
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:water_wheel', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:treated_wood_planks',
      B: 'gtceu:bronze_rod',
      C: 'create:shaft'
    }
  )
})
