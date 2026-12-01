// [customrecipe] type=Shaped 3x3 | out=gtceu:primitive_greenhouse2 | in=minecraft:wheat_seeds,create:brass_casing,gtceu:bronze_machine_casing,minecraft:water_bucket
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:primitive_greenhouse2', 1),
    [
      'AAA',
      'BCB',
      'BDB'
    ],
    {
      A: 'minecraft:wheat_seeds',
      B: 'create:brass_casing',
      C: 'gtceu:bronze_machine_casing',
      D: 'minecraft:water_bucket'
    }
  )
})
