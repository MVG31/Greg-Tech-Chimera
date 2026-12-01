// [customrecipe] type=Milling | out=2x gtceu:crushed_magnetite_ore | in=gtceu:raw_magnetite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_magnetite_ore', 2)
    ],
    'gtceu:raw_magnetite'
  )
})
