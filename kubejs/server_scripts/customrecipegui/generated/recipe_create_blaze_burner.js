// [customrecipe] type=Shaped 3x3 | out=create:blaze_burner | in=create:iron_sheet,gtceu:charcoal_block,minecraft:campfire
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:blaze_burner', 1),
    [
      'A A',
      ' B ',
      'ACA'
    ],
    {
      A: 'create:iron_sheet',
      B: 'gtceu:charcoal_block',
      C: 'minecraft:campfire'
    }
  )
})
