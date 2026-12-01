// [customrecipe] type=Compacting | out=4x gtceu:damascus_steel_ingot | in=gtceu:steel_ingot,gtceu:invar_ingot | heat=superheated
ServerEvents.recipes(event => {
  event.recipes.create.compacting(
    [
      Item.of('gtceu:damascus_steel_ingot', 4)
    ],
    [
      'gtceu:steel_ingot',
      'gtceu:steel_ingot',
      'gtceu:steel_ingot',
      'gtceu:invar_ingot',
      'gtceu:invar_ingot'
    ]
  ).superheated()
})
