// [customrecipe] type=Shaped 3x3 | out=create:electron_tube x2 | in=#c:tools/wire_cutter,gtceu:glass_tube,#c:tools/file,gtceu:red_alloy_single_wire,kubejs:casein_circuit_board
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:electron_tube', 2),
    [
      'ABC',
      'DED',
      '   '
    ],
    {
      A: '#c:tools/wire_cutter',
      B: 'gtceu:glass_tube',
      C: '#c:tools/file',
      D: 'gtceu:red_alloy_single_wire',
      E: 'kubejs:casein_circuit_board'
    }
  )
})
