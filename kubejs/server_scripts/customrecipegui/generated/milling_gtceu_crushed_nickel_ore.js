// [customrecipe] type=Milling | out=2x gtceu:crushed_nickel_ore | in=tfmg:raw_nickel
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_nickel_ore', 2)
    ],
    'tfmg:raw_nickel'
  )
})
