// [customrecipe] type=Mixing | out=2x minecraft:glass | in=minecraft:sand,minecraft:dried_kelp,tfmg:limesand | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      '2x minecraft:glass'
    ],
    [
      'minecraft:sand',
      'minecraft:sand',
      'minecraft:sand',
      'minecraft:dried_kelp',
      'minecraft:dried_kelp',
      'tfmg:limesand',
      'tfmg:limesand'
    ]
  ).heated()
})
