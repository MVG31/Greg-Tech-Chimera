ServerEvents.tags('item', event => {
    event.remove('tfmg:blast_furnace_fuel', 'tfmg:coal_coke_dust')
    event.add('tfmg:blast_furnace_fuel', 'gtceu:coke_gem')
})

ServerEvents.tags('fluid', event => {
    // GT havası TFMG'nin "air" tag'ine girsin (intake hâlâ tfmg:air verdiği sürece ikisi de çalışır)
    event.add('c:air', 'gtceu:air')
    // Blast stove yakıtı: GT creosote girsin, TFMG creosote çıksın (furnace gas kalıyor)
    event.add('tfmg:blast_stove_fuel', 'gtceu:creosote')
    event.remove('tfmg:blast_stove_fuel', ['tfmg:creosote', 'tfmg:flowing_creosote'])
})

ServerEvents.recipes(event => {

    // ---- 1) Eski tarifleri kaldır ----
    const removeIds = [
        'tfmg:vat_machine_recipe/arc_furnace_steel',    // vat içindeki çelik
        'tfmg:industrial_blasting/steel',               // crushed raw iron + flux
        'tfmg:industrial_blasting/steel_from_dust',     // iron dust + flux
        'tfmg:industrial_blasting/steel_from_raw_iron', // raw iron + flux
        'tfmg:casting/steel',                           // tfmg:molten_steel -> tfmg:steel_ingot
        'tfmg:hot_blast/hot_air'                        // tfmg:air + tfmg creosote/furnace gas
    ]
    removeIds.forEach(id => event.remove({ id: id }))

    // ---- 2) TFMG Blast Furnace: eski tarifin aynısı (flux + hot air, coke fırının kendi yakıtı),
    //         sadece demir girdisi MC demir külçesi, çıktı GT sıvı çeliği ----
event.custom({
    type: 'tfmg:industrial_blasting',
    hot_air_usage: 20,
    ingredients: [
        { item: 'minecraft:iron_ingot' },
        { tag: 'tfmg:flux' }
    ],
    processing_time: 20,
    results: [
        { id: 'gtceu:steel', amount: 144 },
        { id: 'tfmg:molten_slag', amount: 80 },
        { id: 'tfmg:furnace_gas', amount: 200 }
    ]
}).id('gtchimera:tfmg/blast_furnace/steel_from_iron_ingot')

    // ---- 3) TFMG Casting: 144 mB GT sıvı çeliği -> GT çelik ingot ----
    event.custom({
        type: 'tfmg:casting',
        ingredients: [
            { type: 'neoforge:single', amount: 144, fluid: 'gtceu:steel' }
        ],
        processing_time: 200,
        results: [
            { id: 'gtceu:steel_ingot' }
        ]
    }).id('gtchimera:tfmg/casting/gt_steel_ingot')

    // ---- 4) Hot air (blast stove): GT air + GT creosote ----
    event.custom({
        type: 'tfmg:hot_blast',
        ingredients: [
            { type: 'neoforge:tag', amount: 100, tag: 'c:air' },
            { type: 'neoforge:single', amount: 20, fluid: 'gtceu:creosote' }
        ],
        processing_time: 160,
        results: [
            { id: 'tfmg:hot_air', amount: 100 },
            { id: 'gtceu:carbon_dioxide', amount: 50 }
        ]
    }).id('gtchimera:tfmg/hot_blast/hot_air_creosote')

    // Furnace gas ile döngü (eski tarifteki ikinci yakıt) korunuyor
    event.custom({
        type: 'tfmg:hot_blast',
        ingredients: [
            { type: 'neoforge:tag', amount: 50, tag: 'c:air' },
            { type: 'neoforge:single', amount: 10, fluid: 'tfmg:furnace_gas' }
        ],
        processing_time: 200,
        results: [
            { id: 'tfmg:hot_air', amount: 50 },
            { id: 'gtceu:carbon_dioxide', amount: 50 }
        ]
    }).id('gtchimera:tfmg/hot_blast/hot_air_furnace_gas')

    // GT fluid solidifier + ingot mold zaten 144 mB -> 1 ingot, ekstra tarif gerekmiyor.
})