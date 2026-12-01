// [customrecipe] type=Pressing | out=2x minecraft:coal | in=tfmg:lignite
ServerEvents.recipes(event => {
  event.recipes.create.pressing(
    [Item.of('minecraft:coal', 2)],
    'tfmg:lignite'
  )
})
