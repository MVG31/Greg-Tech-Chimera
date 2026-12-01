// [customrecipe] type=Shaped 3x3 | out=gtceu:bloomery | in=minecraft:mud_bricks,gtceu:bronze_machine_casing,gtceu:bronze_firebox_casing,gtceu:iron_rotor,gtceu:bronze_pipe_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:bloomery', 1),
    [
      'AAA',
      'ABA',
      'CDE'
    ],
    {
      A: 'minecraft:mud_bricks',
      B: 'gtceu:bronze_machine_casing',
      C: 'gtceu:bronze_firebox_casing',
      D: 'gtceu:iron_rotor',
      E: 'gtceu:bronze_pipe_casing'
    }
  )
})
