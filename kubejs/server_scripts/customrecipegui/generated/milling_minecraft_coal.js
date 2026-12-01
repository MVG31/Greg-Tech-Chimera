// [customrecipe] type=Milling | out=minecraft:coal | in=tfmg:lignite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      'minecraft:coal'
    ],
    'tfmg:lignite'
  )
})
