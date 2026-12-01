// [customrecipe] type=Shaped 3x3 | out=create_connected:item_silo | in=gtceu:wrought_iron_screw,gtceu:wrought_iron_plate,minecraft:barrel
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create_connected:item_silo', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:wrought_iron_screw',
      B: 'gtceu:wrought_iron_plate',
      C: 'minecraft:barrel'
    }
  )
})
