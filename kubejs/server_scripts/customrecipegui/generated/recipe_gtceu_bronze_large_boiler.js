// [customrecipe] type=Shaped 3x3 | out=gtceu:bronze_large_boiler | in=gtceu:nickel_double_wire,create:electron_tube,gtceu:bronze_machine_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:bronze_large_boiler', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'gtceu:nickel_double_wire',
      B: 'create:electron_tube',
      C: 'gtceu:bronze_machine_casing'
    }
  )
})
