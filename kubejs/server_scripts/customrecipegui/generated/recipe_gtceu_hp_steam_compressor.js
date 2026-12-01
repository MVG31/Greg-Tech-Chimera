// [customrecipe] type=Shaped 3x3 | out=gtceu:hp_steam_compressor | in=gtceu:small_bronze_gear,gtceu:steel_plate,gtceu:steel_brick_casing,gtceu:tin_alloy_small_fluid_pipe
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hp_steam_compressor', 1),
    [
      'ABA',
      'BCB',
      'DDD'
    ],
    {
      A: 'gtceu:small_bronze_gear',
      B: 'gtceu:steel_plate',
      C: 'gtceu:steel_brick_casing',
      D: 'gtceu:tin_alloy_small_fluid_pipe'
    }
  )
})
