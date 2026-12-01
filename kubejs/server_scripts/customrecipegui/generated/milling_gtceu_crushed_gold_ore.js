// [customrecipe] type=Milling | out=2x gtceu:crushed_gold_ore | in=minecraft:raw_gold
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_gold_ore', 2)
    ],
    'minecraft:raw_gold'
  )
})
