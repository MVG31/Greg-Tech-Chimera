// [customrecipe] type=Milling | out=2x gtceu:crushed_goethite_ore | in=gtceu:raw_goethite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_goethite_ore', 2)
    ],
    'gtceu:raw_goethite'
  )
})
