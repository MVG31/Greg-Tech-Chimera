// [customrecipe] type=Milling | out=2x gtceu:crushed_chalcopyrite_ore | in=gtceu:raw_chalcopyrite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_chalcopyrite_ore', 2)
    ],
    'gtceu:raw_chalcopyrite'
  )
})
