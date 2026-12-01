// [customrecipe] type=Shaped 3x3 | out=create:item_vault | in=gtceu:wrought_iron_plate,gtceu:wrought_iron_screw,minecraft:barrel
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:item_vault', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:wrought_iron_plate',
      B: 'gtceu:wrought_iron_screw',
      C: 'minecraft:barrel'
    }
  )
})
