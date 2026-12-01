// [customrecipe] type=Milling | out=4x gtceu:crushed_cassiterite_ore | in=gtceu:raw_cassiterite
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_cassiterite_ore', 4)
    ],
    'gtceu:raw_cassiterite'
  )
})
