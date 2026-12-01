// [customrecipe] type=Shaped 3x3 | out=gtceu:large_steam_mixer | in=gtceu:potin_gear,gtceu:industrial_steam_casing,gtceu:small_bronze_gear,gtceu:bronze_machine_casing,tfmg:mixer_blade
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:large_steam_mixer', 1),
    [
      'ABA',
      'CDC',
      'BEB'
    ],
    {
      A: 'gtceu:potin_gear',
      B: 'gtceu:industrial_steam_casing',
      C: 'gtceu:small_bronze_gear',
      D: 'gtceu:bronze_machine_casing',
      E: 'tfmg:mixer_blade'
    }
  )
})
