// [customrecipe] type=Shaped 3x3 | out=gtceu:hp_steam_alloy_smelter | in=gtceu:tin_alloy_small_fluid_pipe,gtceu:steel_plate,gtceu:steel_brick_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hp_steam_alloy_smelter', 1),
    [
      'AAA',
      'BCB',
      'AAA'
    ],
    {
      A: 'gtceu:tin_alloy_small_fluid_pipe',
      B: 'gtceu:steel_plate',
      C: 'gtceu:steel_brick_casing'
    }
  )
})
