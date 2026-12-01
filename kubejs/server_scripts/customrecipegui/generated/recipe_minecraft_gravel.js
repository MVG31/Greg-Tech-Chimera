// [customrecipe] type=Shapeless 3x3 | out=minecraft:gravel | in=minecraft:cobblestone
ServerEvents.recipes(event => {
  event.shapeless('1x minecraft:gravel', [
    'minecraft:cobblestone',
    'minecraft:cobblestone',
    'minecraft:cobblestone'
  ])
})
