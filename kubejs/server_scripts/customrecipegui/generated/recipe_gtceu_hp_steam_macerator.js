// [customrecipe] type=Shaped 3x3 | out=gtceu:hp_steam_macerator | in=minecraft:diamond,gtceu:steel_plate,gtceu:small_bronze_gear,gtceu:steel_brick_casing,gtceu:tin_alloy_small_fluid_pipe
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hp_steam_macerator', 1),
    [
      'ABA',
      'CDC',
      'EBE'
    ],
    {
      A: 'minecraft:diamond',
      B: 'gtceu:steel_plate',
      C: 'gtceu:small_bronze_gear',
      D: 'gtceu:steel_brick_casing',
      E: 'gtceu:tin_alloy_small_fluid_pipe'
    }
  )
})
