
// ---- Ayarlanabilir sabitler ----
const CREOSOTE_TFMG_OVEN = 'gtceu:creosote'   // TFMG fırını GT creosote veriyor
// TFMG fırını TEK girdi (1 odun / 1 kömür) işliyor -> miktarlar girdi başına
const COAL_PRODUCTS_PER_ITEM = 250            // placeholder (4 kömür = 1000 mB)
const CHARCOAL_BYPRODUCTS_PER_ITEM = 250      // placeholder (4 odun = 1000 mB)

ServerEvents.recipes(event => {

    // =====================================================
    // 1) GT COKE OVEN (kömür bloğu -> coke bloğu DOKUNULMADI)
    // =====================================================
    event.remove({ id: 'gtceu:coke_oven/log_to_charcoal' })
    event.remove({ id: 'gtceu:coke_oven/coal_to_coke' })

    // 4 odun -> 4 charcoal + 1 kova creosote, 50 sn
    event.recipes.gtceu.coke_oven('gtc_log_to_charcoal')
        .itemInputs('4x #minecraft:logs_that_burn')
        .itemOutputs('4x minecraft:charcoal')
        .outputFluids(Fluid.of('gtceu:creosote', 1000))
        .duration(1000)

    // 4 kömür -> 4 coke + 2 kova creosote, 50 sn
    event.recipes.gtceu.coke_oven('gtc_coal_to_coke')
        .itemInputs('4x minecraft:coal')
        .itemOutputs('4x gtceu:coke_gem')
        .outputFluids(Fluid.of('gtceu:creosote', 2000))
        .duration(1000)

    // =====================================================
    // 2) TFMG COKE OVEN (30 sn = 600 tick, CO2 yok)
    //    TFMG coking tarifi: 1 item girdi, 1 item çıktı, en fazla 2 sıvı çıktı
    //    (sıra: creosote, ardından byproduct gazı)
    // =====================================================
    event.remove({ id: 'tfmg:coking/charcoal' })
    event.remove({ id: 'tfmg:coking/coal' })

    // 1 odun -> 1 charcoal + 500 mB creosote + charcoal_byproducts   (4 odun = 2000 mB creosote)
    event.custom({
        type: 'tfmg:coking',
        ingredients: [
            { tag: 'minecraft:logs_that_burn' }
        ],
        processing_time: 600,
        results: [
            { id: 'minecraft:charcoal' },
            { id: CREOSOTE_TFMG_OVEN, amount: 2.5 },
            { id: 'gtceu:charcoal_byproducts',amount: 2.5 }
        ]
    }).id('gtchimera:tfmg/coking/charcoal')

    // 1 kömür -> 1 GT coke + 1000 mB creosote + coal_products        (4 kömür = 4000 mB creosote)
    event.custom({
        type: 'tfmg:coking',
        ingredients: [
            { item: 'minecraft:coal' }
        ],
        processing_time: 600,
        results: [
            { id: 'gtceu:coke_gem' },
            { id: CREOSOTE_TFMG_OVEN, amount: 7 },
            { id: 'gtceu:coal_products', amount: 5 }
        ]
    }).id('gtchimera:tfmg/coking/coal')

    // =====================================================
    // 3) COAL PRODUCTS DISTILLATION (ağırdan hafife, aşağıdan yukarı)
    //    300 coal tar -> 100 heavy oil -> 400 creosote -> 200 coal gas
    // =====================================================

    // GT Distillation Tower
    event.recipes.gtceu.distillation_tower('gtc_distill_coal_products')
        .inputFluids(Fluid.of('gtceu:coal_products', 1000))
        .outputFluids(
            Fluid.of('gtceu:coal_tar', 300),
            Fluid.of('gtceu:heavy_oil', 100),
            Fluid.of('gtceu:creosote', 400),
            Fluid.of('gtceu:coal_gas', 200)
        )
        .duration(80)     
        .EUt(120)          

    event.recipes.gtceu.distillation_tower('gtc_distill_creosote_products')
        .inputFluids(Fluid.of('gtceu:creosote', 1000))
        .outputFluids(
            Fluid.of('gtceu:lubricant', 500),
            Fluid.of('gtceu:phenol', 100),
            Fluid.of('gtceu:carbon_dioxide', 200),
            Fluid.of('gtceu:methane', 250)
        )
        .duration(80)     
        .EUt(120)  

    // TFMG Distillation Tower
    event.custom({
        type: 'tfmg:distillation',
        ingredients: [
            { type: 'neoforge:single', amount: 1000, fluid: 'gtceu:coal_products' }
        ],
        processing_time: 1000,
        results: [
            { id: 'gtceu:coal_tar', amount: 300 },
            { id: 'gtceu:heavy_oil', amount: 100 },
            { id: 'gtceu:creosote', amount: 400 },
            { id: 'gtceu:coal_gas', amount: 200 }
        ]
    }).id('gtchimera:tfmg/distillation/coal_products')
})