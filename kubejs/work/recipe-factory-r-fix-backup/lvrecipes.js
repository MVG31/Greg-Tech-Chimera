ServerEvents.recipes(event => {

  // ========== CRYOSTEEL ==========
  event.recipes.gtceu.mixer('gtc_cryosteel_dust')
    .itemInputs(
      '1x gtceu:black_steel_dust',
      '4x gtceu:chromium_dust',
      '1x gtceu:bismuth_dust',
      '1x gtceu:indium_dust'
    )
    .itemOutputs('7x gtceu:cryosteel_dust')
    .duration(200)
    .EUt(30)

  // ========== PERLITE ==========
  event.recipes.gtceu.canner('gtc_perlite_dust')
    .itemInputs('1x gtceu:obsidian_dust')
    .inputFluids(Fluid.of('gtceu:steam', 1000))
    .itemOutputs('1x gtceu:perlite_dust')
    .duration(100)
    .EUt(30)

  // ========== ASBESTOS ==========
  event.recipes.gtceu.mixer('gtc_asbestos_mud')
    .itemInputs('1x minecraft:sugar', '1x gtceu:asbestos_dust')
    .inputFluids(Fluid.of('minecraft:water', 250))
    .itemOutputs('1x kubejs:asbestos_mud')
    .duration(80)
    .EUt(7)

event.recipes.gtceu.mixer('gtc_kovar')
  .itemInputs(
    '3x gtceu:invar_dust',
    '1x gtceu:cobalt_dust'
  )
  .itemOutputs('4x gtceu:kovar_dust')
  .duration(200)
  .EUt(30)

  event.recipes.gtceu.forming_press('gtc_asbestos_plate')
    .itemInputs('1x kubejs:asbestos_mud')
    .itemOutputs('1x kubejs:asbestos_plate')
    .duration(100)
    .EUt(30)

  event.recipes.gtceu.bender('gtc_asbestos_foil')
    .itemInputs('1x kubejs:asbestos_plate')
    .itemOutputs('4x kubejs:asbestos_foil')
    .duration(80)
    .EUt(24)
    .circuit(1)

  // ========== CRYOSTEEL CASING ==========
  event.recipes.gtceu.assembler('gtc_cryosteel_casing')
    .itemInputs(
      '2x gtceu:cryosteel_plate',
      '1x gtceu:stainless_steel_frame',
      '1x gtceu:perlite_dust',
      '1x gtceu:zeolite_dust',
      '1x kubejs:asbestos_foil'
    )
    .itemOutputs('2x kubejs:cryosteel_casing')
    .duration(200)
    .EUt(30)

event.remove({ output: 'gtceu:cupronickel_coil_block' })

event.recipes.gtceu.assembler('gtc_cupronickel_coil')
  .itemInputs(
    '2x gtceu:cupronickel_double_wire',
    '2x tfmg:fireproof_brick',
    '2x kubejs:asbestos_foil'
  )
  .inputFluids(Fluid.of('gtceu:tin_alloy', 144))
  .itemOutputs('1x gtceu:cupronickel_coil_block')
  .duration(200)
  .EUt(30)

  // ========== Sphalerite ==========
  function createOepbfRecipe(id) {
    const factory = event.recipes.gtceu.electric_ore_process_blast_furnace
    if (factory == null) {
      console.warn(`[KubeJS:LV] electric_ore_process_blast_furnace tipi registry'de yok -> skip (${id})`)
      return null
    }
    try {
      const r = factory(id)
      if (r == null) {
        console.error(`[KubeJS:LV] electric_ore_process_blast_furnace recipe olusturulamadi -> skip (${id})`)
        return null
      }
      return r
    } catch (e) {
      console.error(`[KubeJS:LV] electric_ore_process_blast_furnace recipe olusturma hatasi -> skip (${id}) :: ${e}`)
      return null
    }
  }

  let eopbfRecipe1
  eopbfRecipe1 = createOepbfRecipe('gtc_sphalerite_byproducts')
  if (eopbfRecipe1 != null) {
    eopbfRecipe1.itemInputs('8x gtceu:sphalerite_dust')
    eopbfRecipe1.inputFluids(Fluid.of('gtceu:oxygen', 16000))
    eopbfRecipe1.itemOutputs(
      '8x gtceu:zincite_dust',
      '1x gtceu:germanium_dioxide_dust',
      '1x gtceu:gallium_sulfide_dust'
    )
    eopbfRecipe1.outputFluids(Fluid.of('gtceu:sulfur_dioxide', 8000))
    eopbfRecipe1.duration(300)
    eopbfRecipe1.EUt(120)
    eopbfRecipe1.blastFurnaceTemp(1200)
  }

  let eopbfRecipe2
  eopbfRecipe2 = createOepbfRecipe('gtc_chromite_reduction')
  if (eopbfRecipe2 != null) {
    eopbfRecipe2.itemInputs(
      '6x gtceu:chromite_dust',
      '2x gtceu:calcite_dust',
      '2x gtceu:carbon_dust'
    )
    eopbfRecipe2.itemOutputs(
      '3x gtceu:ferrochrome_ingot',
      '2x gtceu:small_tricalcium_phosphate_dust'
    )
    eopbfRecipe2.outputFluids(Fluid.of('gtceu:carbon_monoxide', 2000))
    eopbfRecipe2.duration(300)
    eopbfRecipe2.EUt(120)
    eopbfRecipe2.blastFurnaceTemp(1200)
  }

  let eopbfRecipe3
  eopbfRecipe3 = createOepbfRecipe('stainless_steel_production')
  if (eopbfRecipe3 != null) {
    eopbfRecipe3.itemInputs(
      '11x minecraft:iron_ingot',
      '3x gtceu:ferrochrome_ingot',
      '2x gtceu:nickel_ingot',
      '2x gtceu:manganese_ingot'
    )
    eopbfRecipe3.itemOutputs('18x gtceu:stainless_steel_ingot')
    eopbfRecipe3.duration(400)
    eopbfRecipe3.EUt(120)
    eopbfRecipe3.blastFurnaceTemp(1700)
  }

  // Germanium diode (glass/pe)
  event.recipes.gtceu.assembler('gtc_germanium_diode_glass')
    .itemInputs(
      '1x gtceu:germanium_n9_foil',
      '2x gtceu:fine_kovar_wire',
      '1x gtceu:bakelite_foil',
      '1x minecraft:paper'
    )
    .inputFluids(Fluid.of('gtceu:glass', 144))
    .itemOutputs('2x kubejs:germanium_diode')
    .duration(5 * 20)
    .EUt(30)

  event.recipes.gtceu.assembler('gtc_germanium_diode_pe')
    .itemInputs(
      '1x gtceu:germanium_n9_foil',
      '2x gtceu:fine_kovar_wire',
      '1x gtceu:bakelite_foil',
      '1x minecraft:paper'
    )
    .inputFluids(Fluid.of('gtceu:polyethylene', 144))
    .itemOutputs('4x kubejs:germanium_diode')
    .duration(5 * 20)
    .EUt(30)

// Germanium transistor (assembler)
  event.recipes.gtceu.assembler('gtc_germanium_transistor_assembler')
    .itemInputs(
      '1x gtceu:germanium_n9_foil',
      '1x gtceu:bakelite_plate',
      '1x kubejs:casein_circuit_board',
      '4x gtceu:fine_kovar_wire',
      '1x gtceu:glass_tube',
      '4x gtceu:fine_copper_wire'
    )
    .inputFluids(Fluid.of('gtceu:tin', 144))
    .itemOutputs('1x kubejs:germanium_transistor')
    .duration(6 * 20)
    .EUt(30)

// Germanium transistor (ciruit assembler)
  event.recipes.gtceu.circuit_assembler('gtc_germanium_transistor_circass_tin')
    .itemInputs(
      '1x gtceu:small_germanium_n9_dust',
      '2x gtceu:fine_kovar_wire',
      '1x gtceu:bakelite_foil',
      '1x kubejs:casein_printed_circuit_board'
    )
    .inputFluids(Fluid.of('gtceu:tin', 144))
    .itemOutputs('1x kubejs:germanium_transistor')
    .duration(10 * 20)
    .EUt(30)

  event.recipes.gtceu.circuit_assembler('gtc_germanium_transistor_circass_soldering_alloy')
    .itemInputs(
      '1x gtceu:small_germanium_n9_dust',
      '2x gtceu:fine_kovar_wire',
      '1x gtceu:bakelite_foil',
      '1x kubejs:casein_printed_circuit_board'
    )
    .inputFluids(Fluid.of('gtceu:soldering_alloy', 72))
    .itemOutputs('1x kubejs:germanium_transistor')
    .duration(10 * 20)
    .EUt(30)

// Manganese Processing
//todo
// Gallium/Indium Processing
  event.recipes.gtceu.chemical_reactor('gtc_gallium_chlorination')
      .itemInputs(
          '2x gtceu:gallium_oxide_dust',
          '3x gtceu:carbon_dust'
      )
      .inputFluids(Fluid.of('gtceu:chlorine', 6000))
      .itemOutputs('2x gtceu:gallium_trichloride_dust')
      .outputFluids(Fluid.of('gtceu:carbon_dioxide', 3000))
      .duration(15 * 20)
      .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_indium_chlorination')
      .itemInputs(
          '2x gtceu:indium_oxide_dust',
          '3x gtceu:carbon_dust'
      )
      .inputFluids(Fluid.of('gtceu:chlorine', 6000))
      .itemOutputs('2x gtceu:indium_trichloride_dust')
      .outputFluids(Fluid.of('gtceu:carbon_dioxide', 3000))
      .duration(15 * 20)
      .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_gallium_indium_acid_dissolution')
    .itemInputs(
      '1x gtceu:indium_trichloride_dust',
      '1x gtceu:gallium_trichloride_dust'
    )
    .inputFluids(Fluid.of('gtceu:hydrochloric_acid', 2000))
    .outputFluids(Fluid.of('gtceu:gallium_indium_leach_solution', 2000))
    .duration(8 * 20)
    .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_gallium_indium_ethanol_extraction')
    .inputFluids(
      Fluid.of('gtceu:gallium_indium_leach_solution', 2000),
      Fluid.of('gtceu:ethanol', 1000)
    )
    .outputFluids(
      Fluid.of('gtceu:gallium_ethanol_complex', 1000),
      Fluid.of('gtceu:indium_trichloride_solution', 2000)
    )
    .duration(12 * 20)
    .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_gallium_water_stripping')
    .inputFluids(
      Fluid.of('gtceu:gallium_ethanol_complex', 1000),
      Fluid.of('gtceu:distilled_water', 1000)
    )
    .outputFluids(
      Fluid.of('gtceu:gallium_trichloride_solution', 1000),
      Fluid.of('gtceu:ethanol', 1000)
    )
    .duration(12 * 20)
    .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_gallium_alkaline_conversion')
    .itemInputs('4x gtceu:sodium_hydroxide_dust')
    .inputFluids(
      Fluid.of('gtceu:gallium_trichloride_solution', 1000)
    )
    .itemOutputs('3x gtceu:salt_dust')
    .outputFluids(
      Fluid.of('gtceu:sodium_gallate_solution', 1000),
      Fluid.of('minecraft:water', 1000)
    )
    .duration(6 * 20)
    .EUt(30)

  event.recipes.gtceu.electrolyzer('gtc_gallium_electrolysis')
    .inputFluids(
      Fluid.of('gtceu:sodium_gallate_solution', 1000)
    )
    .itemOutputs(
      '1x gtceu:gallium_dust',
      '1x gtceu:sodium_hydroxide_dust'
    )
    .outputFluids(
      Fluid.of('gtceu:oxygen', 3000),
      Fluid.of('minecraft:water', 1500)
    )
    .duration(6 * 20)
    .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_indium_cementation')
    .itemInputs(
      '3x gtceu:zinc_dust'
    )
    .inputFluids(
      Fluid.of('gtceu:indium_trichloride_solution', 2000)
    )
    .itemOutputs(
      '2x gtceu:indium_dust',
      '3x gtceu:zinc_chloride_dust'
    )
    .duration(8 * 20)
    .EUt(30)

// Nickel Processing
  event.recipes.gtceu.chemical_reactor('gtc_nickel_oxide')
    .itemInputs(
      '10x gtceu:pentlandite_dust'
    )
    .inputFluids(Fluid.of('gtceu:oxygen', 15000))
    .itemOutputs('5x gtceu:garnierite_dust')
    .outputFluids(Fluid.of('gtceu:sulfur_dioxide', 5000))
    .duration(10 * 20)
    .EUt(14)

  event.recipes.gtceu.arc_furnace('gtc_nickel_ingot_arc')
    .itemInputs(
      '1x gtceu:garnierite_dust'
    )
    .inputFluids(Fluid.of('gtceu:hydrogen', 2000))
    .itemOutputs('1x gtceu:nickel_ingot')
    .outputFluids(Fluid.of('minecraft:water', 1000))
    .duration(5 * 20)
    .EUt(14)

  event.recipes.gtceu.chemical_reactor('gtc_germanium_tetrachloride')
    .itemInputs('1x gtceu:germanium_dioxide_dust')
    .inputFluids(Fluid.of('gtceu:hydrochloric_acid', 4000))
    .outputFluids(
      Fluid.of('gtceu:germanium_tetrachloride', 5000),
      Fluid.of('minecraft:water', 2000)
    )
    .duration(100)
    .EUt(30)

  event.recipes.gtceu.distillery('gtc_germanium_from_tetrachloride')
    .inputFluids(Fluid.of('gtceu:germanium_tetrachloride', 1000))
    .outputFluids(Fluid.of('gtceu:chlorine', 4000))
    .itemOutputs('1x gtceu:gtc_germanium_dust')
    .duration(100)
    .EUt(30)
    .circuit(1)

  event.recipes.gtceu.chemical_reactor('gtc_germanium_ceramic')
    .inputFluids(
      Fluid.of('gtceu:germanium_tetrachloride', 5000),
      Fluid.of('minecraft:water', 2000)
    )
    .outputFluids(
      Fluid.of('gtceu:hydrochloric_acid', 4000),
      Fluid.of('gtceu:oxygen', 2000)
    )
    .itemOutputs('3x gtceu:germanium_ceramic_dust')
    .duration(100)
    .EUt(30)

    event.recipes.gtceu.chemical_reactor('highpuregermanium')
    .itemInputs('3x gtceu:germanium_ceramic_dust')
    .inputFluids(Fluid.of('gtceu:hydrogen', 4000))
    .outputFluids(Fluid.of('minecraft:water', 2000))
    .itemOutputs('1x gtceu:high_purity_germanium_dust')
    .duration(100)
    .EUt(30)

  event.recipes.gtceu.laser_engraver('gtc_germanium_n9')
  .itemInputs('2x gtceu:high_purity_germanium_rod')
  .notConsumable(TagPrefix.lens, GTMaterials.Diamond)
  .itemOutputs('1x gtceu:hot_germanium_n9_ingot')
  .duration(100)
  .EUt(30)

  event.recipes.gtceu.vacuum_freezer('gtc_germanium_n9')
  .itemInputs('1x gtceu:hot_germanium_n9_ingot')
  .inputFluids(Fluid.of('gtceu:nitrogen', 4000))
  .itemOutputs('1x gtceu:germanium_n9_ingot')
  .duration(100)
  .EUt(30)


  const inc = 'kubejs:incomplete_lv_circuit'

  event.recipes.create.sequenced_assembly(
    ['gtceu:basic_electronic_circuit'],           // çıktı
    'gtceu:resin_printed_circuit_board',          // base — id yanlışsa değiştir
    [
      // 2x vacuum tube
      event.recipes.create.deploying(inc, [inc, 'gtceu:vacuum_tube']),
      event.recipes.create.deploying(inc, [inc, 'gtceu:vacuum_tube']),
      // 2x electron tube
      event.recipes.create.deploying(inc, [inc, 'create:electron_tube']),
      event.recipes.create.deploying(inc, [inc, 'create:electron_tube']),
      // 2x resistor
      event.recipes.create.deploying(inc, [inc, 'gtceu:resistor']),
      event.recipes.create.deploying(inc, [inc, 'gtceu:resistor']),
      // 2x inductor
      event.recipes.create.deploying(inc, [inc, 'gtceu:inductor']),
      event.recipes.create.deploying(inc, [inc, 'gtceu:inductor']),
      // 2x capacitor
      event.recipes.create.deploying(inc, [inc, 'gtceu:capacitor']),
      event.recipes.create.deploying(inc, [inc, 'gtceu:capacitor']),
      // glue — spout (filling)
      event.recipes.create.filling(inc, [inc, Fluid.of('gtceu:glue', 10)]),
      // steel plate
      event.recipes.create.deploying(inc, [inc, 'gtceu:steel_plate']),
      // press
      event.recipes.create.pressing(inc, inc)
    ]
  )
    .transitionalItem(inc)
    .loops(1)

})
