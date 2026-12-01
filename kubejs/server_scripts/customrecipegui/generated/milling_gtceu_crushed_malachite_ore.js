// [customrecipe] type=Milling | out=2x gtceu:crushed_malachite_ore | in=gtceu:raw_malachite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_malachite_ore', 2)
    ],
    'gtceu:raw_malachite'
  )
})
