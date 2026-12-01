// [customrecipe] type=Milling | out=2x gtceu:crushed_tin_ore | in=gtceu:raw_tin
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_tin_ore', 2)
    ],
    'gtceu:raw_tin'
  )
})
