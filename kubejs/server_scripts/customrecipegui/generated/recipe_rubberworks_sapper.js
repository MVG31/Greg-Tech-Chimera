// [customrecipe] type=Shaped 3x3 | out=rubberworks:sapper | in=create:andesite_casing,createdeco:andesite_support,create:fluid_pipe,create:cogwheel,gtceu:sterling_silver_drill_head,tfmg:cast_iron_fluid_tank
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('rubberworks:sapper', 1),
    [
      'AAB',
      'CDE',
      'AFB'
    ],
    {
      A: 'create:andesite_casing',
      B: 'createdeco:andesite_support',
      C: 'create:fluid_pipe',
      D: 'create:cogwheel',
      E: 'gtceu:sterling_silver_drill_head',
      F: 'tfmg:cast_iron_fluid_tank'
    }
  )
})
