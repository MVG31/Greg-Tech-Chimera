// [customrecipe] type=Milling | out=2x gtceu:crushed_iron_ore | in=minecraft:raw_iron
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_iron_ore', 2)
    ],
    'minecraft:raw_iron'
  )
})
