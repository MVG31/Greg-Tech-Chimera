// [customrecipe] type=Milling | out=2x gtceu:crushed_sulfur_ore | in=gtceu:raw_sulfur
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_sulfur_ore', 2)
    ],
    'gtceu:raw_sulfur'
  )
})
