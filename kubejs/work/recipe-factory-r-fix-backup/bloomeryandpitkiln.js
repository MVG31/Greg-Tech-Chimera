// Custom tag'ler: ingot + dust'u birleştiren "either" tag'leri
ServerEvents.tags('item', event => {
  event.add('kubejs:tin_ingot_or_dust',      '#c:ingots/tin',      '#c:dusts/tin')
  event.add('kubejs:zinc_ingot_or_dust',     '#c:ingots/zinc',     '#c:dusts/zinc')
  event.add('kubejs:gold_ingot_or_dust',     '#c:ingots/gold',     '#c:dusts/gold')
  event.add('kubejs:silver_ingot_or_dust',   '#c:ingots/silver',   '#c:dusts/silver')
  event.add('kubejs:copper_ingot_or_dust',   '#c:ingots/copper',   '#c:dusts/copper')
  event.add('kubejs:iron_ingot_or_dust',     '#c:ingots/iron',     '#c:dusts/iron')
  event.add('kubejs:bismuth_ingot_or_dust',  '#c:ingots/bismuth',  '#c:dusts/bismuth')
  event.add('kubejs:nickel_ingot_or_dust',   '#c:ingots/nickel',   '#c:dusts/nickel')
  event.add('kubejs:lead_ingot_or_dust',     '#c:ingots/lead',     '#c:dusts/lead')
  event.add('kubejs:antimony_ingot_or_dust', '#c:ingots/antimony', '#c:dusts/antimony')
})

ServerEvents.recipes(event => {
  const TIN      = '#kubejs:tin_ingot_or_dust'
  const ZINC     = '#kubejs:zinc_ingot_or_dust'
  const GOLD     = '#kubejs:gold_ingot_or_dust'
  const SILVER   = '#kubejs:silver_ingot_or_dust'
  const COPPER   = '#kubejs:copper_ingot_or_dust'
  const IRON     = '#kubejs:iron_ingot_or_dust'
  const BISMUTH  = '#kubejs:bismuth_ingot_or_dust'
  const NICKEL   = '#kubejs:nickel_ingot_or_dust'
  const LEAD     = '#kubejs:lead_ingot_or_dust'
  const ANTIMONY = '#kubejs:antimony_ingot_or_dust'
  const REDSTONE = 'minecraft:redstone'
  const MAGNESITE = 'gtceu:magnesite_dust'
  const ALUM_SIL = 'gtceu:kyanite_dust'
  const BRONZE = 'gtceu:bronze_ingot'
  const BRASS = 'create:brass_ingot'
  const ELECTRUM = 'gtceu:electrum_ingot'
  const BISMUTH_BRONZE = 'gtceu:bismuth_bronze_ingot'
  const BLACK_BRONZE = 'gtceu:black_bronze_ingot'
  const INVAR = 'gtceu:invar_ingot'
  const REDSTONE_ALLOY = 'gtceu:red_alloy_ingot'
  const CUPRONICKEL = 'gtceu:cupronickel_ingot'
  const TIN_ALLOY = 'gtceu:tin_alloy_ingot'
  const BATTERY = 'gtceu:battery_alloy_ingot'
  const ANDESITE_ALLOY = 'create:andesite_alloy'
  const SLAG = 'tfmg:slag_block'
  const ASH = 'gtceu:ash_dust'

  const kiln = (id, inputs, outputs) => {
    const kilnRecipes = [
      { suffix: '_charcoal', inputIds: ['3x minecraft:charcoal'].concat(inputs), duration: 200 },
      { suffix: '_coal',     inputIds: ['2x minecraft:coal'].concat(inputs),     duration: 140 },
      { suffix: '_coke',     inputIds: ['1x gtceu:coke_gem'].concat(inputs),     duration: 100 }
    ]

    const kilnFactory = event.recipes.gtceu.pit_kiln_foundry
    if (kilnFactory == null) {
      console.warn(`[KubeJS:PKF] pit_kiln_foundry tipi registry'de yok -> skip (${id})`)
      return
    }
    kilnRecipes.forEach(kilnRecipe => {
      try {
        const r = kilnFactory(`kubejs:pit_kiln_foundry/${id}${kilnRecipe.suffix}`)
        if (r == null) {
          console.error(`[KubeJS:PKF] pit_kiln_foundry recipe olusturulamadi -> skip (${id}${kilnRecipe.suffix})`)
          return
        }
        r.itemInputs(kilnRecipe.inputIds)
        r.itemOutputs(outputs)
        r.duration(kilnRecipe.duration)
      } catch (e) {
        console.error(`[KubeJS:PKF] pit_kiln_foundry recipe olusturma hatasi -> skip (${id}${kilnRecipe.suffix}) :: ${e}`)
      }
    })
  }

  kiln('bronze',         [TIN, `4x ${COPPER}`], [`4x ${BRONZE}`, `2x ${ASH}`])
  kiln('brass',          [ZINC, `4x ${COPPER}`], [`4x ${BRASS}`, `2x ${ASH}`])
  kiln('electrum',       [GOLD, SILVER], [`2x ${ELECTRUM}`, `2x ${ASH}`])
  kiln('bismuth_bronze', [BISMUTH, `4x ${BRASS}`], [`4x ${BISMUTH_BRONZE}`, `2x ${ASH}`])
  kiln('black_bronze',   [ELECTRUM, `4x ${COPPER}`], [`4x ${BLACK_BRONZE}`, `2x ${ASH}`])
  kiln('invar',          [`2x ${IRON}`, NICKEL], [`3x ${INVAR}`, `2x ${ASH}`])
  kiln('redstone_alloy', [`4x ${REDSTONE}`, COPPER], [REDSTONE_ALLOY, `2x ${ASH}`])
  kiln('cupronickel',    [COPPER, NICKEL], [`2x ${CUPRONICKEL}`, `2x ${ASH}`])
  kiln('tin_alloy',      [TIN, IRON], [`2x ${TIN_ALLOY}`, `2x ${ASH}`])
  kiln('battery_alloy',  [`4x ${LEAD}`, ANTIMONY], [`4x ${BATTERY}`, `2x ${ASH}`])
  kiln('andesite_alloy', [`5x ${BRASS}`, `3x ${IRON}`], [`6x ${ANDESITE_ALLOY}`])
})

ServerEvents.recipes(event => {
  const HEMATITE  = 'gtceu:hematite_dust'
  const MAGNETITE = 'gtceu:magnetite_dust'
  const CHARCOAL  = 'minecraft:charcoal'
  const CALCITE   = 'gtceu:calcite_dust'
  const WROUGHT   = 'gtceu:wrought_iron_ingot'
  const WOOD      = 'gtceu:wood_bolt'
  const SLAG      = 'tfmg:slag_block'
  const ASH       = 'gtceu:ash_dust'

  const bloom = (id, inputs, mainOut, duration) => {
    const bloomFactory = event.recipes.gtceu.bloomery
    if (bloomFactory == null) {
      console.warn(`[KubeJS:BLO] bloomery tipi registry'de yok -> skip (${id})`)
      return
    }
    try {
      const r = bloomFactory(`kubejs:bloomery_${id}`)
      if (r == null) {
        console.error(`[KubeJS:BLO] bloomery recipe olusturulamadi -> skip (${id})`)
        return
      }
      r.itemInputs(inputs)
      r.itemOutputs(
        mainOut,
        `2x ${SLAG}`,
        `2x ${ASH}`
      )
      r.duration(duration)
    } catch (e) {
      console.error(`[KubeJS:BLO] bloomery recipe olusturma hatasi -> skip (${id}) :: ${e}`)
    }
  }

  bloom('hematite',
    [`24x ${HEMATITE}`, `24x ${CHARCOAL}`, `2x ${WOOD}`],
    `12x ${WROUGHT}`, 1200)
  bloom('hematite_calcite',
    [`24x ${HEMATITE}`, `20x ${CHARCOAL}`, `12x ${CALCITE}`],
    `16x ${WROUGHT}`, 900)
  bloom('magnetite',
    [`24x ${MAGNETITE}`, `24x ${CHARCOAL}`, `2x ${WOOD}`],
    `20x ${WROUGHT}`, 1200)
  bloom('magnetite_calcite',
    [`24x ${MAGNETITE}`, `20x ${CHARCOAL}`, `12x ${CALCITE}`],
    `24x ${WROUGHT}`, 900)
})
