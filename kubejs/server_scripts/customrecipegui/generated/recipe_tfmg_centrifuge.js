// [customrecipe] type=Shaped 3x3 | out=tfmg:centrifuge | in=gtceu:long_invar_rod,tfmg:nickel_bars
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:centrifuge', 1),
    [
      ' A ',
      'BAB',
      'BAB'
    ],
    {
      A: 'gtceu:long_invar_rod',
      B: 'tfmg:nickel_bars'
    }
  )
})
