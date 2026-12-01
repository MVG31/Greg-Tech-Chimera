// [customrecipe] type=Shaped 3x3 | out=fluidlogistics:copper_basin | in=gtceu:copper_plate,gtceu:invar_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('fluidlogistics:copper_basin', 1),
    [
      'A A',
      'B B',
      'ABA'
    ],
    {
      A: 'gtceu:copper_plate',
      B: 'gtceu:invar_plate'
    }
  )
})
