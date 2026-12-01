// [customrecipe] type=Shaped 3x3 | out=gtceu:hp_steam_extractor | in=gtceu:wrought_iron_plate,gtceu:steel_plate,gtceu:small_bronze_gear,gtceu:steel_brick_casing,gtceu:tin_alloy_small_fluid_pipe
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hp_steam_extractor', 1),
    [
      'ABA',
      'CDB',
      'EEE'
    ],
    {
      A: 'gtceu:wrought_iron_plate',
      B: 'gtceu:steel_plate',
      C: 'gtceu:small_bronze_gear',
      D: 'gtceu:steel_brick_casing',
      E: 'gtceu:tin_alloy_small_fluid_pipe'
    }
  )
})
