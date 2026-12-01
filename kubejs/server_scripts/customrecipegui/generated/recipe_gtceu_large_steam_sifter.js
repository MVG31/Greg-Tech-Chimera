// [customrecipe] type=Shaped 3x3 | out=gtceu:large_steam_sifter | in=tfmg:brass_frame,create:copper_casing,gtceu:bronze_rotor,tfmg:copper_frame,gtceu:item_filter
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:large_steam_sifter', 1),
    [
      'AAA',
      'BCB',
      'DED'
    ],
    {
      A: 'tfmg:brass_frame',
      B: 'create:copper_casing',
      C: 'gtceu:bronze_rotor',
      D: 'tfmg:copper_frame',
      E: 'gtceu:item_filter'
    }
  )
})
