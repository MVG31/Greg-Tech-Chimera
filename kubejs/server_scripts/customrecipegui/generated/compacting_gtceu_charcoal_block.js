// [customrecipe] type=Compacting | out=gtceu:charcoal_block | in=minecraft:charcoal
ServerEvents.recipes(event => {
  event.recipes.create.compacting(
    [
      'gtceu:charcoal_block'
    ],
    [
      'minecraft:charcoal',
      'minecraft:charcoal',
      'minecraft:charcoal',
      'minecraft:charcoal',
      'minecraft:charcoal',
      'minecraft:charcoal',
      'minecraft:charcoal',
      'minecraft:charcoal',
      'minecraft:charcoal'
    ]
  )
})
