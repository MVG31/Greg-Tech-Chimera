ServerEvents.recipes(event => {
  const baseDur = 6000 // 5 dk

  const TIER_MARKER = {
    base:  'gtceu:wood_bolt',
    water: 'minecraft:stick',
    bone:  'gtceu:long_wood_rod',
    fert:  'gtceu:treated_wood_rod'
  }

  function applyTierMarker(markerRecipeAGH, suf) {
    if (markerRecipeAGH == null) {
      console.error(`[KubeJS:AGH] Tier marker icin recipe nesnesi null -> skip (${suf})`)
      return
    }
    markerRecipeAGH.notConsumableItem(`1x ${TIER_MARKER[suf]}`)
  }

  function createAdvancedGreenhouse(id) {
    const factory = event.recipes.gtceu.advanced_greenhouse
    if (factory == null) {
      console.warn(`[KubeJS:AGH] advanced_greenhouse tipi registry'de yok -> skip (${id})`)
      return null
    }
    return factory(id)
  }
  function tree(id, sapling, log, bonus) {
    const treeTiers = [
      { suf: 'base',  fluid: false, bone: false, fert: false, dur: baseDur,        logs: 16, sap: 4,  side: 4 },
      { suf: 'water', fluid: true,  bone: false, fert: false, dur: baseDur - 1200, logs: 20, sap: 6,  side: 6 },
      { suf: 'bone',  fluid: true,  bone: true,  fert: false, dur: baseDur - 2400, logs: 24, sap: 8,  side: 8 },
      { suf: 'fert',  fluid: true,  bone: true,  fert: true,  dur: baseDur - 3600, logs: 28, sap: 10, side: 10 }
    ]

    treeTiers.forEach(t => {
      const outs = [`${t.logs}x ${log}`, `${t.sap}x ${sapling}`]
      if (bonus) outs.push(`${t.side}x ${bonus}`)

      const treeRecipeAGH = createAdvancedGreenhouse(`pgh2_${id}_${t.suf}`)
      if (treeRecipeAGH == null) return

      treeRecipeAGH.notConsumableItem(`8x ${sapling}`)

      applyTierMarker(treeRecipeAGH, t.suf)

      // itemOutputs array'i dogrudan kabul ediyor (bloomery scriptindeki
      // .itemInputs(inputs) ile ayni yontem) - apply/spread'e gerek yok.
      treeRecipeAGH.itemOutputs(outs)
      treeRecipeAGH.duration(t.dur)

      if (t.fluid) treeRecipeAGH.inputFluids(Fluid.of('minecraft:water', 1000))
      if (t.bone)  treeRecipeAGH.itemInputs('1x minecraft:bone_meal')
      if (t.fert)  treeRecipeAGH.itemInputs('1x gtceu:fertilizer')
    })
  }

  function crop(id, seed, product) {
    const cropTiers = [
      { suf: 'base',  fluid: false, bone: false, fert: false, dur: baseDur,        out: 16 },
      { suf: 'water', fluid: true,  bone: false, fert: false, dur: baseDur - 1200, out: 20 },
      { suf: 'bone',  fluid: true,  bone: true,  fert: false, dur: baseDur - 2400, out: 24 },
      { suf: 'fert',  fluid: true,  bone: true,  fert: true,  dur: baseDur - 3600, out: 32 }
    ]

    cropTiers.forEach(t => {
      const cropRecipeAGH = createAdvancedGreenhouse(`pgh2_${id}_${t.suf}`)
      if (cropRecipeAGH == null) return

      cropRecipeAGH.notConsumableItem(`8x ${seed}`)
      cropRecipeAGH.itemOutputs(`${t.out}x ${product}`)
      cropRecipeAGH.duration(t.dur)

      if (t.fluid) cropRecipeAGH.inputFluids(Fluid.of('minecraft:water', 1000))
      if (t.bone)  cropRecipeAGH.itemInputs('1x minecraft:bone_meal')
      if (t.fert)  cropRecipeAGH.itemInputs('1x gtceu:fertilizer')
    })
  }

  // Ağaçlar
  tree('oak',      'minecraft:oak_sapling',       'minecraft:oak_log',      'minecraft:apple')
  tree('birch',    'minecraft:birch_sapling',     'minecraft:birch_log',    null)
  tree('spruce',   'minecraft:spruce_sapling',    'minecraft:spruce_log',   null)
  tree('jungle',   'minecraft:jungle_sapling',    'minecraft:jungle_log',   null)
  tree('acacia',   'minecraft:acacia_sapling',    'minecraft:acacia_log',   null)
  tree('dark_oak', 'minecraft:dark_oak_sapling',  'minecraft:dark_oak_log', null)
  tree('cherry',   'minecraft:cherry_sapling',    'minecraft:cherry_log',   null)
  tree('mangrove', 'minecraft:mangrove_propagule','minecraft:mangrove_log', null)
  tree('rubber',   'gtceu:rubber_sapling',        'gtceu:rubber_log',       'gtceu:sticky_resin')

  // Crop
  crop('sugar_cane', 'minecraft:sugar_cane',          'minecraft:sugar_cane')
  crop('wheat',      'minecraft:wheat_seeds',         'minecraft:wheat')
  crop('carrot',     'minecraft:carrot',              'minecraft:carrot')
  crop('potato',     'minecraft:potato',              'minecraft:potato')
  crop('beetroot',   'minecraft:beetroot_seeds',      'minecraft:beetroot')
  crop('melon',      'minecraft:melon_seeds',         'minecraft:melon')
  crop('pumpkin',    'minecraft:pumpkin_seeds',       'minecraft:pumpkin')
  crop('nether_wart','minecraft:nether_wart',         'minecraft:nether_wart')
  crop('cabbage',    'farmersdelight:cabbage_seeds',  'farmersdelight:cabbage')
  crop('tomato',     'farmersdelight:tomato_seeds',   'farmersdelight:tomato')
  crop('onion',      'farmersdelight:onion',          'farmersdelight:onion')
  crop('rice',       'farmersdelight:rice',           'farmersdelight:rice_panicle')
})


