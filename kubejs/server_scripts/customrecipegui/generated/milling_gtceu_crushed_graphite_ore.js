// [customrecipe] type=Milling | out=2x gtceu:crushed_graphite_ore | in=gtceu:raw_graphite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_graphite_ore', 2)
    ],
    'gtceu:raw_graphite'
  )
})
