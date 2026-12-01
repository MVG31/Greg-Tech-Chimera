// [customrecipe] type=Shaped 3x3 | out=create:encased_fan | in=create:shaft,create:andesite_casing,gtceu:steel_rotor
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:encased_fan', 1),
    [
      ' A ',
      ' B ',
      ' C '
    ],
    {
      A: 'create:shaft',
      B: 'create:andesite_casing',
      C: 'gtceu:steel_rotor'
    }
  )
})
