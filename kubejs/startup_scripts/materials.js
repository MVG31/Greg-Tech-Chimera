GTCEuStartupEvents.registry('gtceu:material', event => {

  event.create('cryosteel')
    .ingot()
    .dust()
    .color(0x7EC8E3)
    .secondaryColor(0x4A9EBE)
    .iconSet(GTMaterialIconSet.METALLIC)
    .components('1x black_steel', '4x chromium', '1x bismuth', '1x tin')
    .formula('(FeNi)(CuAgAu)4CrInBi')
    .blastTemp(1700)
    .flags(
      GTMaterialFlags.GENERATE_PLATE,
      GTMaterialFlags.GENERATE_ROD,
      GTMaterialFlags.GENERATE_BOLT_SCREW
    )

  event.create('casein_plastic')
    .polymer()
    .ingot()
    .fluid()
    .color(0xF0E6D2)
    .secondaryColor(0xD4C4A8)
    .iconSet(GTMaterialIconSet.DULL)
    .flags(
      GTMaterialFlags.GENERATE_PLATE,
      GTMaterialFlags.GENERATE_FOIL,
      GTMaterialFlags.GENERATE_ROD,
      GTMaterialFlags.GENERATE_RING
    )

  event.create('bakelite')
    .polymer()
    .ingot()
    .fluid()
    .color(0x964B00)
    .secondaryColor(0x4A2E1B)
    .iconSet(GTMaterialIconSet.DULL)
    .flags(
      GTMaterialFlags.GENERATE_PLATE,
      GTMaterialFlags.GENERATE_FOIL,
      GTMaterialFlags.GENERATE_ROD,
      GTMaterialFlags.GENERATE_RING
    )

  event.create('phenolic_resin')
    .fluid()
    .color(0xC4A574)

  event.create('coal_products')
    .gas()
    .color(0x2B2B2B)
    .secondaryColor(0x5A4A3A)
    .iconSet(GTMaterialIconSet.FLUID)

  event.create('gtc_germanium')
    .ingot()
    .dust()
    .fluid()
    .color(0x8DB600)
    .secondaryColor(0x6B8E23)
    .iconSet(GTMaterialIconSet.METALLIC)
    .formula('Ge')
    .blastTemp(1200)
    .flags(
      GTMaterialFlags.GENERATE_PLATE,
      GTMaterialFlags.GENERATE_ROD,
      GTMaterialFlags.GENERATE_FOIL,
    )
      event.create('kovar')
    .ingot()
    .dust()
    .fluid()
    .color(0xADD8E6)
    .secondaryColor(0xADD8E6)
    .iconSet(GTMaterialIconSet.METALLIC)
    .components('3x invar','1x cobalt')
    .formula('Fe6Ni3Co')
    .blastTemp(1700)
    .flags(
      GTMaterialFlags.GENERATE_PLATE,
      GTMaterialFlags.GENERATE_ROD,
      GTMaterialFlags.GENERATE_FOIL,
      GTMaterialFlags.GENERATE_FINE_WIRE,
      GTMaterialFlags.GENERATE_BOLT_SCREW
    )

  event.create('germanium_ceramic')
    .dust()
    .ingot()
    .color(0x6B8E23)
    .secondaryColor(0x556B2F)
    .iconSet(GTMaterialIconSet.DULL)
    .components('1x gtc_germanium', '2x oxygen')
    .formula('GeO2')

  event.create('ferrochrome')
    .fluid()
    .ingot()
    .color(0xFFFDD0)
    .secondaryColor(0xFFFDD0)
    .iconSet(GTMaterialIconSet.FLUID)
    .components('1x iron', '2x chromium')
    .formula('FeCr2')

    event.create('germanium_tetrachloride')
    .fluid()
    .color(0x6B8E23)
    .secondaryColor(0x556B2F)
    .iconSet(GTMaterialIconSet.FLUID)
    .components('1x gtc_germanium', '4x chlorine')
    .formula('GeCl4')

  event.create('germanium_n9')
    .ingot()
    .dust()
    .fluid()
    .color(0x8DB600)
    .secondaryColor(0x6B8E23)
    .iconSet(GTMaterialIconSet.SHINY)
    .formula('Ge')
    .blastTemp(1800)
    .flags(
      GTMaterialFlags.GENERATE_PLATE,
      GTMaterialFlags.GENERATE_ROD,
      GTMaterialFlags.GENERATE_FOIL,
      GTMaterialFlags.GENERATE_FINE_WIRE,
    )
    event.create('high_purity_germanium')
    .dust()
    .ingot()
    .color(0x6B8E23)
    .secondaryColor(0x556B2F)
    .iconSet(GTMaterialIconSet.DULL)
    .formula('Ge')
    .flags(GTMaterialFlags.GENERATE_ROD)


  event.create('germanium_dioxide')
    .dust()
    .color(0x6B8E23)
    .secondaryColor(0x556B2F)
    .iconSet(GTMaterialIconSet.DULL)
    .components('1x gtc_germanium', '2x oxygen')
    .formula('GeO2')
    // GALLIUM-INDIUM LINE
  event.create('gallium_oxide')
    .dust()
    .color(0xF5F5F5)
    .iconSet(GTMaterialIconSet.DULL)
    .components('2x gallium', '3x oxygen')
    .flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

  event.create('indium_oxide')
    .dust()
    .color(0xFEFEB4)
    .iconSet(GTMaterialIconSet.DULL)
    .components('2x indium', '3x oxygen')
    .flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

  event.create('zinc_chloride')
    .dust()
    .color(0xFEFEB4)
    .iconSet(GTMaterialIconSet.DULL)
    .components('1x zinc', '2x chlorine')

  event.create('gallium_trichloride')
      .dust()
      .color(0xF5E6EA)
      .iconSet(GTMaterialIconSet.DULL)
      .components('1x gallium', '3x chlorine')
      .flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

  event.create('indium_trichloride')
    .dust()
    .color(0xF7EEF0)
    .iconSet(GTMaterialIconSet.DULL)
    .components('1x indium', '3x chlorine')
    .flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

  event.create('gallium_indium_leach_solution')
      .liquid(new GTFluidBuilder()
          .temperature(298)
          .attribute(GTFluidAttributes.ACID)
      )
      .color(0xEDE5EC)
      .formula('HGaCl4·HInCl4')
  event.create('gallium_ethanol_complex')
      .liquid(new GTFluidBuilder()
          .temperature(298)
      )
      .color(0xF5DFE6)
      .formula('GaCl3·C2H5OH')

  event.create('gallium_trichloride_solution')
      .liquid(new GTFluidBuilder()
          .temperature(298)
          .attribute(GTFluidAttributes.ACID)
      )
      .color(0xF7EAEE)
      .formula('GaCl3·H2O')

  event.create('indium_trichloride_solution')
      .liquid(new GTFluidBuilder()
          .temperature(298)
          .attribute(GTFluidAttributes.ACID)
      )
      .color(0xE1EAF5)
      .formula('InCl3·H2O')

  event.create('sodium_gallate_solution')
      .liquid(new GTFluidBuilder()
          .temperature(298)
      )
      .color(0xEBE6F2)
      .formula('Na[Ga(OH)4]')
})

StartupEvents.registry('item', event => {
  event.create('casein_circuit_board')
    .displayName('Casein Circuit Board')
    .texture('gtceu:item/plastic_circuit_board')

  event.create('casein_printed_circuit_board')
    .displayName('Casein Printed Circuit Board')
    .texture('gtceu:item/plastic_printed_circuit_board')

  event.create('germanium_diode')
    .displayName('Germanium Diode')
    .texture('kubejs:item/germaniumdiode')

  event.create('germanium_transistor')
    .displayName('Germanium Transistor')
    .texture('kubejs:item/germaniumtransistor')

  event.create('asbestos_mud')
    .displayName('Asbestos Mud')
    .texture('tfmg:item/nitrate_dust')

  event.create('asbestos_plate')
    .displayName('Asbestos Plate')
    .texture('tfmg:item/aluminum_sheet')

  event.create('asbestos_foil')
    .displayName('Asbestos Foil')
    .texture('kubejs:item/asbestosfoil')
})