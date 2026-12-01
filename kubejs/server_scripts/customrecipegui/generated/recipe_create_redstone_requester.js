// [customrecipe] type=Shaped 3x3 | out=create:redstone_requester | in=gtceu:wrought_iron_screw,create:transmitter,minecraft:redstone,create:item_vault,gtceu:cobalt_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:redstone_requester', 1),
    [
      'ABA',
      'CDC',
      'EEE'
    ],
    {
      A: 'gtceu:wrought_iron_screw',
      B: 'create:transmitter',
      C: 'minecraft:redstone',
      D: 'create:item_vault',
      E: 'gtceu:cobalt_plate'
    }
  )
})
