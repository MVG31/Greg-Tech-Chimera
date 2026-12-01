// [customrecipe] type=Shaped 3x3 | out=create:package_frogport | in=minecraft:slime_ball,gtceu:wrought_iron_screw,gtceu:cobalt_plate,create_connected:item_silo,create:andesite_casing,create:electron_tube
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:package_frogport', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'minecraft:slime_ball',
      B: 'gtceu:wrought_iron_screw',
      C: 'gtceu:cobalt_plate',
      D: 'create_connected:item_silo',
      E: 'create:andesite_casing',
      F: 'create:electron_tube'
    }
  )
})
