// [customrecipe] type=Shaped 3x3 | out=rubberworks:compressor | in=tfmg:cast_iron_sheet,create:shaft,createdeco:andesite_support,create:fluid_pipe,gtceu:steel_block,gtceu:black_bronze_normal_item_pipe,tfmg:cast_iron_ingot
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('rubberworks:compressor', 1),
    [
      'ABC',
      'DEF',
      'AGA'
    ],
    {
      A: 'tfmg:cast_iron_sheet',
      B: 'create:shaft',
      C: 'createdeco:andesite_support',
      D: 'create:fluid_pipe',
      E: 'gtceu:steel_block',
      F: 'gtceu:black_bronze_normal_item_pipe',
      G: 'tfmg:cast_iron_ingot'
    }
  )
})
