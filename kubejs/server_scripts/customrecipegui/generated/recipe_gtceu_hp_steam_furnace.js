// [customrecipe] type=Shaped 3x3 | out=gtceu:hp_steam_furnace | in=gtceu:tin_alloy_small_fluid_pipe,gtceu:wrought_iron_plate,gtceu:steel_brick_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hp_steam_furnace', 1),
    [
      'AAA',
      'BCB',
      'AAA'
    ],
    {
      A: 'gtceu:tin_alloy_small_fluid_pipe',
      B: 'gtceu:wrought_iron_plate',
      C: 'gtceu:steel_brick_casing'
    }
  )
})
