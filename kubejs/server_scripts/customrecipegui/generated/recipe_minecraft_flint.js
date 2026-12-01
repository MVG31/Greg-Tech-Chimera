// [customrecipe] type=Shapeless 3x3 | out=minecraft:flint | in=minecraft:gravel
ServerEvents.recipes(event => {
  event.shapeless('1x minecraft:flint', [
    'minecraft:gravel',
    'minecraft:gravel',
    'minecraft:gravel'
  ])
})
