ServerEvents.recipes(event => {
  const baseDur = 6000 // 5 dk

  const TIER_MARKER = {
    base:  'gtceu:wood_bolt',
    water: 'minecraft:stick',
    bone:  'gtceu:long_wood_rod',
    fert:  'gtceu:treated_wood_rod'
  }

  function applyTierMarker(r, suf) {
    if (r == null) {
      console.error(`[KubeJS:PEH] Tier marker icin recipe nesnesi null -> skip (${suf})`)
      return
    }
    r.notConsumableItem(`1x ${TIER_MARKER[suf]}`)
  }

  function createPrimitiveGreenhouse(id) {
    const factory = event.recipes.gtceu.primitive_greenhouse2
    if (factory == null) {
      console.warn(`[KubeJS:PEH] primitive_greenhouse2 tipi registry'de yok -> skip (${id})`)
      return null
    }
    try {
      const r = factory(id)
      if (r == null) {
        console.error(`[KubeJS:PEH] primitive_greenhouse2 recipe olusturulamadi -> skip (${id})`)
      }
      return r
    } catch (e) {
      console.error(`[KubeJS:PEH] primitive_greenhouse2 recipe olusturma hatasi -> skip (${id}) :: ${e}`)
      return null
    }
  }

  function tree(id, sapling, log, bonus) {
    const tiers = [
      { suf: 'base',  fluid: false, bone: false, fert: false, dur: baseDur,        logs: 16, sap: 4,  side: 4 },
      { suf: 'water', fluid: true,  bone: false, fert: false, dur: baseDur - 1200, logs: 20, sap: 6,  side: 6 },
      { suf: 'bone',  fluid: true,  bone: true,  fert: false, dur: baseDur - 2400, logs: 24, sap: 8,  side: 8 },
      { suf: 'fert',  fluid: true,  bone: true,  fert: true,  dur: baseDur - 3600, logs: 28, sap: 10, side: 10 }
    ]

    tiers.forEach(t => {
      const outs = [`${t.logs}x ${log}`, `${t.sap}x ${sapling}`]
      if (bonus) outs.push(`${t.side}x ${bonus}`)

      const r = createPrimitiveGreenhouse(`pgh2_${id}_${t.suf}`)
      if (r == null) return

      r.notConsumableItem(`8x ${sapling}`)

      applyTierMarker(r, t.suf)

      // itemOutputs array'i dogrudan kabul ediyor (bloomery scriptindeki
      // .itemInputs(inputs) ile ayni yontem) - apply/spread'e gerek yok.
      r.itemOutputs(outs)
      r.duration(t.dur)

      if (t.fluid) r.inputFluids(Fluid.of('minecraft:water', 1000))
      if (t.bone)  r.itemInputs('1x minecraft:bone_meal')
      if (t.fert)  r.itemInputs('1x gtceu:fertilizer')
    })
  }

  function crop(id, seed, product) {
    const tiers = [
      { suf: 'base',  fluid: false, bone: false, fert: false, dur: baseDur,        out: 16 },
      { suf: 'water', fluid: true,  bone: false, fert: false, dur: baseDur - 1200, out: 20 },
      { suf: 'bone',  fluid: true,  bone: true,  fert: false, dur: baseDur - 2400, out: 24 },
      { suf: 'fert',  fluid: true,  bone: true,  fert: true,  dur: baseDur - 3600, out: 32 }
    ]

    tiers.forEach(t => {
      const r = createPrimitiveGreenhouse(`pgh2_${id}_${t.suf}`)
      if (r == null) return

      r.notConsumableItem(`8x ${seed}`)
      r.itemOutputs(`${t.out}x ${product}`)
      r.duration(t.dur)

      if (t.fluid) r.inputFluids(Fluid.of('minecraft:water', 1000))
      if (t.bone)  r.itemInputs('1x minecraft:bone_meal')
      if (t.fert)  r.itemInputs('1x gtceu:fertilizer')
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
