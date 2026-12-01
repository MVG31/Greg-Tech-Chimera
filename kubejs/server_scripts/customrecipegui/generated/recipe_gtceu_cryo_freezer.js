// [customrecipe] type=Shaped 3x3 | out=gtceu:cryo_freezer | in=gtceu:basic_electronic_circuit,gtceu:lv_gas_collector,gtceu:lv_energy_input_hatch,gtceu:lv_chemical_bath,gtceu:nickel_single_cable,kubejs:cryosteel_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:cryo_freezer', 1),
    [
      'AAA',
      'BCD',
      'EFE'
    ],
    {
      A: 'gtceu:basic_electronic_circuit',
      B: 'gtceu:lv_gas_collector',
      C: 'gtceu:lv_energy_input_hatch',
      D: 'gtceu:lv_chemical_bath',
      E: 'gtceu:nickel_single_cable',
      F: 'kubejs:cryosteel_casing'
    }
  )
})
