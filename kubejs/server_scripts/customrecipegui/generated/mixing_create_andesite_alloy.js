// [customrecipe] type=Mixing | out=8x create:andesite_alloy | in=create:brass_ingot,tfmg:cast_iron_ingot | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      '8x create:andesite_alloy'
    ],
    [
      'create:brass_ingot',
      'create:brass_ingot',
      'create:brass_ingot',
      'create:brass_ingot',
      'create:brass_ingot',
      'tfmg:cast_iron_ingot',
      'tfmg:cast_iron_ingot',
      'tfmg:cast_iron_ingot'
    ]
  ).heated()
})
