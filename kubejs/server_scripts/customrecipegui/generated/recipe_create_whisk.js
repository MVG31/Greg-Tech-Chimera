// [customrecipe] type=Shaped 3x3 | out=create:whisk | in=#c:tools/wrench,gtceu:wrought_iron_ring,#c:tools/hammer,gtceu:long_wrought_iron_rod,gtceu:nickel_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:whisk', 1),
    [
      'ABC',
      'DED',
      'DED'
    ],
    {
      A: '#c:tools/wrench',
      B: 'gtceu:wrought_iron_ring',
      C: '#c:tools/hammer',
      D: 'gtceu:long_wrought_iron_rod',
      E: 'gtceu:nickel_plate'
    }
  )
})
