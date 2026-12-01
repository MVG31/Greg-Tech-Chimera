// [customrecipe] type=Milling | out=2x gtceu:crushed_pyrite_ore | in=gtceu:raw_pyrite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_pyrite_ore', 2)
    ],
    'gtceu:raw_pyrite'
  )
})
