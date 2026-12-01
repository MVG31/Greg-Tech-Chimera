// [customrecipe] type=Compacting | out=4x minecraft:coal | in=gtceu:raw_coal
ServerEvents.recipes(event => {
  event.recipes.create.compacting(
    [
      Item.of('minecraft:coal', 4)
    ],
    [
      'gtceu:raw_coal'
    ]
  )
})
