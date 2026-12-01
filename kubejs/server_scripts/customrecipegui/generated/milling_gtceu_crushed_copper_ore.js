// [customrecipe] type=Milling | out=2x gtceu:crushed_copper_ore | in=minecraft:raw_copper
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_copper_ore', 2)
    ],
    'minecraft:raw_copper'
  )
})
