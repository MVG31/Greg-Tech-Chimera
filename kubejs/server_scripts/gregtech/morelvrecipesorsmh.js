ServerEvents.recipes(event => {

  // 1) Formaldehyde — LV Chem Reactor, 5 sn
  // 1B Methane + 1B Oxygen → 1B Formaldehyde + 2B Hydrogen
  event.recipes.gtceu.chemical_reactor('formaldehyde_from_methane')
    .inputFluids('gtceu:methane 1000', 'gtceu:oxygen 1000')
    .outputFluids('gtceu:formaldehyde 1000', 'gtceu:hydrogen 2000')
    .duration(100)
    .EUt(30)


  // 2) Phenolic Resin — LV Chem Reactor, 5 sn
  // 500mb Phenol + 500mb Formaldehyde, NaOH katalizör (tüketilmiyor: input+output çifti)
  event.recipes.gtceu.chemical_reactor('phenolic_resin')
    .notConsumable(TagPrefix.dust, GTMaterials.SodiumHydroxide)
    .inputFluids('gtceu:phenol 500', 'gtceu:formaldehyde 1000')
    .outputFluids('gtceu:phenolic_resin 1000')
    .duration(100)
    .EUt(30)


  // 3) Bakelite — LV Mixer, 5 sn
  // Asbestos dust + 288mb Phenolic Resin → gtceu:bakelite_ingot
  event.recipes.gtceu.mixer('bakelite_from_resin')
    .itemInputs('gtceu:asbestos_dust')
    .inputFluids('gtceu:phenolic_resin 288')
    .outputFluids('gtceu:bakelite 288')
    .duration(100)
    .EUt(30)


  // 4) Good Electronic Circuit
  // Basic circuit yerine kubejs:germanium_transistor
  // Board: phenolic_printed_circuit_board
  event.remove({ output: 'gtceu:good_electronic_circuit' })

  // Soldering Alloy
  event.recipes.gtceu.circuit_assembler('good_electronic_circuit_soldering')
    .itemInputs(
      '2x kubejs:germanium_transistor',
      '2x gtceu:resistor',
      '1x gtceu:phenolic_printed_circuit_board'
    )
    .inputFluids('gtceu:soldering_alloy 72')
    .itemOutputs('2x gtceu:good_electronic_circuit')
    .duration(200)
    .EUt(30)

  // Tin
  event.recipes.gtceu.circuit_assembler('good_electronic_circuit_tin')
    .itemInputs(
      '2x kubejs:germanium_transistor',
      '2x gtceu:resistor',
      '1x gtceu:phenolic_printed_circuit_board'
    )
    .inputFluids('gtceu:tin 144')
    .itemOutputs('2x gtceu:good_electronic_circuit')
    .duration(200)
    .EUt(30)
})