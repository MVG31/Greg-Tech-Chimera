// [customrecipe] type=Shaped 3x3 | out=create:mechanical_saw | in=gtceu:wrought_iron_buzzsaw_blade,gtceu:wrought_iron_plate,create:andesite_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:mechanical_saw', 1),
    [
      '   ',
      ' A ',
      'BCB'
    ],
    {
      A: 'gtceu:wrought_iron_buzzsaw_blade',
      B: 'gtceu:wrought_iron_plate',
      C: 'create:andesite_casing'
    }
  )
})
