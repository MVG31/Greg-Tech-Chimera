// [customrecipe] type=Shaped 3x3 | out=tfmg:coke_oven x2 | in=tfmg:cast_iron_ingot,gtceu:coke_oven_bricks
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:coke_oven', 2),
    [
      ' A ',
      'ABA',
      ' A '
    ],
    {
      A: 'tfmg:cast_iron_ingot',
      B: 'gtceu:coke_oven_bricks'
    }
  )
})
