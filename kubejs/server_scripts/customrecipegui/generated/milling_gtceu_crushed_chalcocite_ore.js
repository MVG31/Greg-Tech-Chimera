// [customrecipe] type=Milling | out=2x gtceu:crushed_chalcocite_ore | in=gtceu:raw_chalcocite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_chalcocite_ore', 2)
    ],
    'gtceu:raw_chalcocite'
  )
})
