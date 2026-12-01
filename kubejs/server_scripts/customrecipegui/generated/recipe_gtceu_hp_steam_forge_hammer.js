// [customrecipe] type=Shaped 3x3 | out=gtceu:hp_steam_forge_hammer | in=gtceu:small_bronze_gear,gtceu:steel_plate,gtceu:wrought_iron_plate,gtceu:steel_brick_casing,gtceu:tin_alloy_small_fluid_pipe,minecraft:anvil
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hp_steam_forge_hammer', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:small_bronze_gear',
      B: 'gtceu:steel_plate',
      C: 'gtceu:wrought_iron_plate',
      D: 'gtceu:steel_brick_casing',
      E: 'gtceu:tin_alloy_small_fluid_pipe',
      F: 'minecraft:anvil'
    }
  )
})
