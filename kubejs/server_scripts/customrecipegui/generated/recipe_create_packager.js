// [customrecipe] type=Shaped 3x3 | out=create:packager | in=create:item_vault,gtceu:potin_plate,create:electron_tube,create:cardboard_block,minecraft:redstone,gtceu:double_cobalt_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:packager', 1),
    [
      'ABC',
      'BDB',
      'EFE'
    ],
    {
      A: 'create:item_vault',
      B: 'gtceu:potin_plate',
      C: 'create:electron_tube',
      D: 'create:cardboard_block',
      E: 'minecraft:redstone',
      F: 'gtceu:double_cobalt_plate'
    }
  )
})
