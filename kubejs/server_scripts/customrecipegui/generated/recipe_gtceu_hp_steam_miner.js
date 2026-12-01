// [customrecipe] type=Shaped 3x3 | out=gtceu:hp_steam_miner | in=gtceu:small_bronze_gear,gtceu:wrought_iron_plate,gtceu:tin_alloy_small_fluid_pipe,gtceu:steel_brick_casing,minecraft:diamond
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hp_steam_miner', 1),
    [
      'ABA',
      'CDC',
      'EBE'
    ],
    {
      A: 'gtceu:small_bronze_gear',
      B: 'gtceu:wrought_iron_plate',
      C: 'gtceu:tin_alloy_small_fluid_pipe',
      D: 'gtceu:steel_brick_casing',
      E: 'minecraft:diamond'
    }
  )
})
