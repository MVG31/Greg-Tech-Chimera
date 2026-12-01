// [customrecipe] type=Shaped 3x3 | out=gtceu:advanced_greenhouse | in=minecraft:wheat_seeds,create:electron_tube,gtceu:lv_machine_casing,gtceu:solid_machine_casing,minecraft:water_bucket
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:advanced_greenhouse', 1),
    [
      'AAA',
      'BCB',
      'DED'
    ],
    {
      A: 'minecraft:wheat_seeds',
      B: 'create:electron_tube',
      C: 'gtceu:lv_machine_casing',
      D: 'gtceu:solid_machine_casing',
      E: 'minecraft:water_bucket'
    }
  )
})
