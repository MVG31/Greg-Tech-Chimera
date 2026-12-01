// [customrecipe] type=Shaped 3x3 | out=createaddition:diamond_grit_sandpaper | in=minecraft:slime_ball,gtceu:diamond_dust,create:sand_paper
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('createaddition:diamond_grit_sandpaper', 1),
    [
      'AB ',
      'CC ',
      '   '
    ],
    {
      A: 'minecraft:slime_ball',
      B: 'gtceu:diamond_dust',
      C: 'create:sand_paper'
    }
  )
})
