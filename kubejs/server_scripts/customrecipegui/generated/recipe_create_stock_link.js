// [customrecipe] type=Shaped 3x3 | out=create:stock_link | in=create:electron_tube,create:transmitter,minecraft:redstone,gtceu:wrought_iron_screw,create:item_vault,gtceu:cobalt_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:stock_link', 1),
    [
      'ABC',
      'DED',
      ' F '
    ],
    {
      A: 'create:electron_tube',
      B: 'create:transmitter',
      C: 'minecraft:redstone',
      D: 'gtceu:wrought_iron_screw',
      E: 'create:item_vault',
      F: 'gtceu:cobalt_plate'
    }
  )
})
