ServerEvents.recipes(event => {

  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { item: 'gtceu:sulfur_dust' },
      { item: 'gtceu:sulfur_dust' },
      { item: 'gtceu:saltpeter_dust' },
      { type: 'neoforge:single', fluid: 'minecraft:water', amount: 1000 }
    ],
    machines: ['tfmg:mixing'],
    min_size: 1,
    processing_time: 100,
    results: [{ amount: 500, id: 'gtceu:sulfuric_acid' }]
  }).id('gtc:vat/sulfuric_acid')

  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { type: 'neoforge:single', fluid: 'gtceu:sulfuric_acid', amount: 1000 },
      { item: 'gtceu:salt_dust' },
      { type: 'neoforge:single', fluid: 'minecraft:water', amount: 1000 }
    ],
    machines: ['tfmg:mixing'],
    min_size: 1,
    processing_time: 150,
    results: [
      { amount: 1000, id: 'gtceu:hydrochloric_acid' },
      { id: 'gtceu:sodium_bisulfate_dust', count: 7 }
    ]
  }).id('gtc:vat/hydrochloric_acid')

  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { type: 'neoforge:single', fluid: 'gtceu:sulfuric_acid', amount: 1000 },
      { type: 'neoforge:single', fluid: 'gtceu:air', amount: 16000 },
      { item: 'gtceu:saltpeter_dust' },
      { item: 'gtceu:saltpeter_dust' }
    ],
    machines: ['tfmg:mixing'],
    min_size: 1,
    processing_time: 200,
    results: [{ amount: 1000, id: 'gtceu:nitric_acid' }]
  }).id('gtc:vat/nitric_acid')

  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { type: 'neoforge:single', fluid: 'gtceu:sulfuric_acid', amount: 500 },
      { type: 'neoforge:single', fluid: 'gtceu:ethanol', amount: 500 },
      { type: 'neoforge:single', fluid: 'gtceu:air', amount: 16000 }
    ],
    machines: ['tfmg:mixing'],
    min_size: 3,
    processing_time: 300,
    results: [{ amount: 1000, id: 'gtceu:acetic_acid' }]
  }).id('gtc:vat/acetic_acid')

  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { type: 'neoforge:single', fluid: 'gtceu:acetic_acid', amount: 100 },
      { type: 'neoforge:single', fluid: 'minecraft:milk', amount: 1000 },
      { type: 'neoforge:single', fluid: 'rubberworks:resin', amount: 100 },
      { type: 'neoforge:single', fluid: 'gtceu:air', amount: 1000 }
    ],
    machines: ['tfmg:mixing'],
    min_size: 1,
    processing_time: 250,
    results: [{ id: 'gtceu:casein_plastic_ingot', count: 8 }]
  }).id('gtc:vat/casein_plastic')

  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { item: 'gtceu:sodium_bisulfate_dust', count: 7 },
      { item: 'gtceu:zinc_plate' },
      { type: 'neoforge:single', fluid: 'gtceu:air', amount: 16000 }
    ],
    machines: ['tfmg:mixing'],
    min_size: 1,
    processing_time: 250,
    results: [
      { amount: 500, id: 'gtceu:sodium_persulfate' },
      { amount: 1000, id: 'minecraft:water' }
    ]
  }).id('gtc:vat/sodium_persulfate')

  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'superheated',
    ingredients: [
      { item: 'gtceu:purified_cassiterite_ore', count: 5 }
    ],
    machines: ['tfmg:centrifuge'],
    min_size: 1,
    processing_time: 300,
    results: [
      { id: 'gtceu:refined_cassiterite_ore', count: 4 },
      { id: 'gtceu:bismuth_dust', count: 1 }
    ]
  }).id('gtc:vat/refined_cassiterite')
  
  // 1 kova su + 1 bio chaff = 500 mb biomass
  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { type: 'neoforge:single', fluid: 'minecraft:water', amount: 1000 },
      { item: 'gtceu:bio_chaff' }
    ],
    machines: ['tfmg:mixing'],
    min_size: 1,
    processing_time: 100,
    results: [{ amount: 500, id: 'gtceu:biomass' }]
  }).id('gtc:vat/biomass')

  // biomass centrifuge → ethanol + water + wood dust
  event.custom({
    type: 'tfmg:vat_machine_recipe',
    heat_requirement: 'heated',
    ingredients: [
      { type: 'neoforge:single', fluid: 'gtceu:biomass', amount: 1000 }
    ],
    machines: ['tfmg:centrifuge'],
    min_size: 1,
    processing_time: 200,
    results: [
      { amount: 500, id: 'gtceu:ethanol' },
      { amount: 500, id: 'minecraft:water' },
      { id: 'gtceu:wood_dust', count: 1 }
    ]
  }).id('gtc:vat/biomass_centrifuge')
})