// ============================================================================
// GTCEU 8.0.3 UYUM NOTU  (29.11.2026)
//
// Bu dosyadaki tarifler, GTCEU 8.0.3'te ARTIK BULUNMAYAN materyalleri
// kullaniyordu (lang dosyasinda material kayitlari yok => item ID'leri yok):
//   gtceu:manganese_sulfide_dust     -> yok
//   gtceu:manganese_oxide_dust       -> yok
//   gtceu:nickel_sulfide_dust        -> yok
//   gtceu:nickel_oxide_dust          -> yok
//   gtceu:tantalum_niobium_oxide_dust-> yok
//
// Bu yuzden "Failed to read ingredient ... Item with ID ... does not exist"
// hatasi aliniyordu. Tarifler hata vermemesi icin devre disi birakildi.
//
// 8.0.3'te mevcut olan benzer materyaller (yeniden yazmak istersen):
//   pentlandite, garnierite, tantalite, tantalum, niobium, pyrochlore,
//   cobalt_oxide, arsenic_trioxide, gallium_sulfide, zincite, massicot,
//   cadmium, germanium, sulfur_dioxide, sulfur_trioxide
// ============================================================================
if (false) {

ServerEvents.recipes(event => {
  event.recipes.gtceu.chemical_reactor('gtc_manganese_sulfide_roasting')
    .itemInputs('3x gtceu:manganese_sulfide_dust')
    .inputFluids(Fluid.of('gtceu:oxygen', 5000))
    .itemOutputs('2x gtceu:manganese_oxide_dust')
    .outputFluids(Fluid.of('gtceu:sulfur_dioxide', 2000))
    .duration(200)
    .EUt(30)

  event.recipes.gtceu.arc_furnace('gtc_manganese_reduction')
    .itemInputs('2x gtceu:manganese_oxide_dust')
    .inputFluids(Fluid.of('gtceu:hydrogen', 4000))
    .itemOutputs('1x gtceu:manganese_ingot')
    .outputFluids(Fluid.of('minecraft:water', 2000))
    .duration(200)
    .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_nickel_sulfide_roasting')
    .itemInputs('3x gtceu:nickel_sulfide_dust')
    .inputFluids(Fluid.of('gtceu:oxygen', 5000))
    .itemOutputs('2x gtceu:nickel_oxide_dust')
    .outputFluids(Fluid.of('gtceu:sulfur_dioxide', 2000))
    .duration(200)
    .EUt(30)

  event.recipes.gtceu.arc_furnace('gtc_nickel_reduction')
    .itemInputs('2x gtceu:nickel_oxide_dust')
    .inputFluids(Fluid.of('gtceu:hydrogen', 4000))
    .itemOutputs('1x gtceu:nickel_ingot')
    .outputFluids(Fluid.of('minecraft:water', 2000))
    .duration(200)
    .EUt(30)

  event.recipes.gtceu.chemical_reactor('gtc_tantalite_leaching')
    .itemInputs('9x gtceu:tantalite_dust')
    .inputFluids(Fluid.of('gtceu:sulfuric_acid', 2000))
    .itemOutputs(
      '3x gtceu:manganese_sulfide_dust',
      '8x gtceu:tantalum_niobium_oxide_dust'
    )
    .outputFluids(
      Fluid.of('gtceu:hydrogen', 4000),
      Fluid.of('gtceu:oxygen', 8000)
    )
    .duration(200)
    .EUt(30)
})

}
