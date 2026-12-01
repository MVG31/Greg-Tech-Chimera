// [customrecipe] type=Milling | out=2x gtceu:crushed_galena_ore | in=tfmg:galena
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_galena_ore', 2)
    ],
    'tfmg:galena'
  )
})
