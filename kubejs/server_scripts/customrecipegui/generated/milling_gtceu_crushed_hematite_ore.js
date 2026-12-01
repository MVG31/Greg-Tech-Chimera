// [customrecipe] type=Milling | out=2x gtceu:crushed_hematite_ore | in=gtceu:raw_hematite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_hematite_ore', 2)
    ],
    'gtceu:raw_hematite'
  )
})
