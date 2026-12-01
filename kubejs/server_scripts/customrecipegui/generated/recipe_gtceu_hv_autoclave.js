// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_autoclave | in=gtceu:stainless_steel_plate,minecraft:glass,gtceu:hv_machine_hull,gtceu:good_electronic_circuit,gtceu:hv_electric_pump
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_autoclave', 1),
    [
      'ABA',
      'ACA',
      'DED'
    ],
    {
      A: 'gtceu:stainless_steel_plate',
      B: 'minecraft:glass',
      C: 'gtceu:hv_machine_hull',
      D: 'gtceu:good_electronic_circuit',
      E: 'gtceu:hv_electric_pump'
    }
  )
})
