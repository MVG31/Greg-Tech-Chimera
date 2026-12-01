// [customrecipe] type=Milling | out=2x gtceu:crushed_lithium_ore | in=tfmg:raw_lithium
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_lithium_ore', 2)
    ],
    'tfmg:raw_lithium'
  )
})
