// [customrecipe] type=Shaped 3x3 | out=tfmg:air_intake x3 | in=create:shaft,tfmg:cast_iron_pipe,tfmg:cast_iron_ingot,steampowered:cast_iron_cogwheel,gtceu:ulv_machine_casing,minecraft:iron_bars,gtceu:iron_rotor
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:air_intake', 3),
    [
      'ABC',
      'DED',
      'FGF'
    ],
    {
      A: 'create:shaft',
      B: 'tfmg:cast_iron_pipe',
      C: 'tfmg:cast_iron_ingot',
      D: 'steampowered:cast_iron_cogwheel',
      E: 'gtceu:ulv_machine_casing',
      F: 'minecraft:iron_bars',
      G: 'gtceu:iron_rotor'
    }
  )
})
