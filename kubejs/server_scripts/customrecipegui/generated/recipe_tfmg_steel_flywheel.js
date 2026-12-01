// [customrecipe] type=Shaped 3x3 | out=tfmg:steel_flywheel | in=gtceu:steel_plate,gtceu:wrought_iron_rod,create:shaft
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:steel_flywheel', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:steel_plate',
      B: 'gtceu:wrought_iron_rod',
      C: 'create:shaft'
    }
  )
})
