// [customrecipe] type=Shaped 3x3 | out=gtceu:large_steam_centrifuge | in=gtceu:bronze_gear,gtceu:bronze_rotor,gtceu:industrial_steam_casing,gtceu:bronze_machine_casing,gtceu:small_bronze_gear,tfmg:centrifuge
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:large_steam_centrifuge', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:bronze_gear',
      B: 'gtceu:bronze_rotor',
      C: 'gtceu:industrial_steam_casing',
      D: 'gtceu:bronze_machine_casing',
      E: 'gtceu:small_bronze_gear',
      F: 'tfmg:centrifuge'
    }
  )
})
