// [customrecipe] type=Shaped 3x3 | out=gtceu:capacitor | in=gtceu:cobalt_foil,gtceu:copper_plate,minecraft:paper,gtceu:copper_single_wire
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:capacitor', 1),
    [
      'ABA',
      'ACA',
      'DBD'
    ],
    {
      A: 'gtceu:cobalt_foil',
      B: 'gtceu:copper_plate',
      C: 'minecraft:paper',
      D: 'gtceu:copper_single_wire'
    }
  )
})
