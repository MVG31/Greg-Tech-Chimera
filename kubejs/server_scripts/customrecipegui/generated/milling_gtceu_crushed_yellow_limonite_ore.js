// [customrecipe] type=Milling | out=2x gtceu:crushed_yellow_limonite_ore | in=gtceu:raw_yellow_limonite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_yellow_limonite_ore', 2)
    ],
    'gtceu:raw_yellow_limonite'
  )
})
