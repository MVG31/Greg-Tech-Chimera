ServerEvents.recipes(event => {

  // ---- EBF karşılıklarını kaldır ----
  ;[
    'gtceu:cobaltite_dust',
    'gtceu:pyrite_dust',
    'gtceu:galena_dust',
    'gtceu:ilmenite_dust',
    'gtceu:pentlandite_dust',
    'gtceu:stibnite_dust',
    'gtceu:chalcopyrite_dust',
    'gtceu:tetrahedrite_dust'
  ].forEach(id => {
    event.remove({ type: 'gtceu:electric_blast_furnace', input: id })
  })

  // ---- OEPBF tarifleri icin guvenli recipe factory ----
  function createOepbfRecipe(id) {
    const factory = event.recipes.gtceu.electric_ore_process_blast_furnace
    if (factory == null) {
      console.warn(`[KubeJS:EOPBF] electric_ore_process_blast_furnace tipi registry'de yok -> skip (${id})`)
      return null
    }
    try {
      const r = factory(id)
      if (r == null) {
        console.error(`[KubeJS:EOPBF] electric_ore_process_blast_furnace recipe olusturulamadi -> skip (${id})`)
        return null
      }
      return r
    } catch (e) {
      console.error(`[KubeJS:EOPBF] electric_ore_process_blast_furnace recipe olusturma hatasi -> skip (${id}) :: ${e}`)
      return null
    }
  }

  // 1) Cobaltite + 3B O2 → CoO + As2O3 + 1B SO2
  let recipeA
  recipeA = createOepbfRecipe('eopbf_cobaltite')
  if (recipeA != null) {
    recipeA.itemInputs('1x gtceu:cobaltite_dust')
    recipeA.inputFluids(Fluid.of('gtceu:oxygen', 3000))
    recipeA.itemOutputs(
      '1x gtceu:cobalt_oxide_dust',
      '1x gtceu:arsenic_trioxide_dust'
    )
    recipeA.outputFluids(Fluid.of('gtceu:sulfur_dioxide', 1000))
    recipeA.duration(200)
    recipeA.EUt(120)
    recipeA.blastFurnaceTemp(600)
  }

  // 2) Pyrite + 3B O2 → hematite + ash %11 + 2B SO2
  let recipeB
  recipeB = createOepbfRecipe('eopbf_pyrite')
  if (recipeB != null) {
    recipeB.itemInputs('1x gtceu:pyrite_dust')
    recipeB.inputFluids(Fluid.of('gtceu:oxygen', 3000))
    recipeB.itemOutputs('1x gtceu:hematite_dust')
    recipeB.chancedOutput('1x gtceu:ash_dust', 1100) // 11% (10000 = %100)
    recipeB.outputFluids(Fluid.of('gtceu:sulfur_dioxide', 2000))
    recipeB.duration(200)
    recipeB.EUt(120)
    recipeB.blastFurnaceTemp(600)
  }

  // 3) 5 Galena + 15B O2 → 5 massicot + 2 Ag + 1 Cd + 5B SO3
  let recipeC
  recipeC = createOepbfRecipe('eopbf_galena')
  if (recipeC != null) {
    recipeC.itemInputs('5x gtceu:galena_dust')
    recipeC.inputFluids(Fluid.of('gtceu:oxygen', 15000))
    recipeC.itemOutputs(
      '5x gtceu:massicot_dust',
      '2x gtceu:silver_dust',
      '1x gtceu:cadmium_dust'
    )
    recipeC.outputFluids(Fluid.of('gtceu:sulfur_trioxide', 5000))
    recipeC.duration(400)
    recipeC.EUt(120)
    recipeC.blastFurnaceTemp(600)
  }

  // 4) 5 Ilmenite + 1 C → wrought iron + 3 rutile + CO2
  let recipeD
  recipeD = createOepbfRecipe('eopbf_ilmenite')
  if (recipeD != null) {
    recipeD.itemInputs(
      '5x gtceu:ilmenite_dust',
      '1x gtceu:carbon_dust'
    )
    recipeD.itemOutputs(
      '1x gtceu:wrought_iron_ingot',
      '3x gtceu:rutile_dust'
    )
    recipeD.outputFluids(Fluid.of('gtceu:carbon_dioxide', 1000))
    recipeD.duration(400)
    recipeD.EUt(120)
    recipeD.blastFurnaceTemp(1200)
  }

  // 5) Pentlandite + 3B O2 → garnierite + 1.5B SO2
  let recipeE
  recipeE = createOepbfRecipe('eopbf_pentlandite')
  if (recipeE != null) {
    recipeE.itemInputs('1x gtceu:pentlandite_dust')
    recipeE.inputFluids(Fluid.of('gtceu:oxygen', 3000))
    recipeE.itemOutputs('1x gtceu:garnierite_dust')
    recipeE.outputFluids(Fluid.of('gtceu:sulfur_dioxide', 1500))
    recipeE.duration(200)
    recipeE.EUt(120)
    recipeE.blastFurnaceTemp(600)
  }

  // 6) Stibnite + 3B O2 → Sb2O3 + 1.5B SO2
  let recipeF
  recipeF = createOepbfRecipe('eopbf_stibnite')
  if (recipeF != null) {
    recipeF.itemInputs('1x gtceu:stibnite_dust')
    recipeF.inputFluids(Fluid.of('gtceu:oxygen', 3000))
    recipeF.itemOutputs('1x gtceu:antimony_trioxide_dust')
    recipeF.outputFluids(Fluid.of('gtceu:sulfur_dioxide', 1500))
    recipeF.duration(200)
    recipeF.EUt(120)
    recipeF.blastFurnaceTemp(600)
  }

  let recipeG
  recipeG = createOepbfRecipe('eopbf_chalcopyrite')
  if (recipeG != null) {
    recipeG.itemInputs(
      '1x gtceu:chalcopyrite_dust',
      '1x gtceu:silicon_dioxide_dust'
    )
    recipeG.inputFluids(Fluid.of('gtceu:oxygen', 3000))
    recipeG.itemOutputs(
      '1x gtceu:cupric_oxide_dust',
      '1x gtceu:ferrosilite_dust'
    )
    recipeG.outputFluids(Fluid.of('gtceu:sulfur_dioxide', 2000))
    recipeG.duration(200)
    recipeG.EUt(120)
    recipeG.blastFurnaceTemp(600)
  }

  // 9) Tetrahedrite + 3B O2 → CuO + Sb2O3 + 2B SO2
  let recipeH
  recipeH = createOepbfRecipe('eopbf_tetrahedrite')
  if (recipeH != null) {
    recipeH.itemInputs('1x gtceu:tetrahedrite_dust')
    recipeH.inputFluids(Fluid.of('gtceu:oxygen', 3000))
    recipeH.itemOutputs(
      '1x gtceu:cupric_oxide_dust',
      '1x gtceu:antimony_trioxide_dust'
    )
    recipeH.outputFluids(Fluid.of('gtceu:sulfur_dioxide', 2000))
    recipeH.duration(200)
    recipeH.EUt(120)
    recipeH.blastFurnaceTemp(600)
  }
})
