// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_bender | in=gtceu:hv_electric_piston,gtceu:stainless_steel_plate,gtceu:good_electronic_circuit,gtceu:hv_machine_hull,gtceu:hv_electric_motor,gtceu:copper_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_bender', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:hv_electric_piston',
      B: 'gtceu:stainless_steel_plate',
      C: 'gtceu:good_electronic_circuit',
      D: 'gtceu:hv_machine_hull',
      E: 'gtceu:hv_electric_motor',
      F: 'gtceu:copper_single_cable'
    }
  )
})
