// [customrecipe] type=Compacting | out=3x gtceu:invar_ingot | in=gtceu:wrought_iron_ingot,gtceu:nickel_ingot | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.compacting(
    [
      Item.of('gtceu:invar_ingot', 3)
    ],
    [
      'gtceu:wrought_iron_ingot',
      'gtceu:wrought_iron_ingot',
      'gtceu:nickel_ingot'
    ]
  ).heated()
})
