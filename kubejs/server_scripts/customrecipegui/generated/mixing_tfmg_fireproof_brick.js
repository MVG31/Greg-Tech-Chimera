// [customrecipe] type=Mixing | out=8x tfmg:fireproof_brick | in=minecraft:clay_ball,tfmg:fireclay_ball,minecraft:sand,gtceu:graphite_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      '8x tfmg:fireproof_brick'
    ],
    [
      'minecraft:clay_ball',
      'minecraft:clay_ball',
      'minecraft:clay_ball',
      'minecraft:clay_ball',
      'tfmg:fireclay_ball',
      'tfmg:fireclay_ball',
      'minecraft:sand',
      'minecraft:sand',
      'gtceu:graphite_dust'
    ]
  ).heated()
})
