// [customrecipe] type=Shaped 3x3 | out=gtceu:vacuum_tube | in=gtceu:glass_tube,gtceu:steel_bolt,kubejs:casein_circuit_board,gtceu:copper_single_wire
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:vacuum_tube', 1),
    [
      ' A ',
      'BCB',
      'DDD'
    ],
    {
      A: 'gtceu:glass_tube',
      B: 'gtceu:steel_bolt',
      C: 'kubejs:casein_circuit_board',
      D: 'gtceu:copper_single_wire'
    }
  )
})
