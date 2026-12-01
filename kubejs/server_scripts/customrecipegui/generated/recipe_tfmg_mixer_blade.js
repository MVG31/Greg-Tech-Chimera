// [customrecipe] type=Shaped 3x3 | out=tfmg:mixer_blade | in=#c:tools/screwdriver,create:shaft,#c:tools/hammer,#c:tools/wrench,gtceu:nickel_plate,gtceu:bronze_rotor
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:mixer_blade', 1),
    [
      'ABC',
      ' BD',
      'EFE'
    ],
    {
      A: '#c:tools/screwdriver',
      B: 'create:shaft',
      C: '#c:tools/hammer',
      D: '#c:tools/wrench',
      E: 'gtceu:nickel_plate',
      F: 'gtceu:bronze_rotor'
    }
  )
})
