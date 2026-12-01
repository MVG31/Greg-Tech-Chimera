// kubejs/startup_scripts/hide_from_creative_tabs.js

const hide = [
  // Vanilla & Genel
  'minecraft:stone_sword', 'minecraft:stone_pickaxe', 'minecraft:stone_axe',
  'minecraft:stone_shovel', 'minecraft:stone_hoe',
  'minecraft:iron_sword', 'minecraft:iron_pickaxe', 'minecraft:iron_axe',
  'minecraft:iron_shovel', 'minecraft:iron_hoe',
  'minecraft:golden_sword', 'minecraft:golden_pickaxe', 'minecraft:golden_axe',
  'minecraft:golden_shovel', 'minecraft:golden_hoe',
  'minecraft:diamond_sword', 'minecraft:diamond_pickaxe', 'minecraft:diamond_axe',
  'minecraft:diamond_shovel', 'minecraft:diamond_hoe',
  'minecraft:netherite_sword', 'minecraft:netherite_pickaxe', 'minecraft:netherite_axe',
  'minecraft:netherite_shovel', 'minecraft:netherite_hoe',
  'minecraft:netherite_scrap', 'minecraft:ancient_debris',
  'minecraft:furnace', 'minecraft:blast_furnace', 'minecraft:furnace_minecart',
  'minecraft:trial_spawner', 'minecraft:crafter', 'minecraft:turtle_helmet',

  // GTCEu
  'gtceu:copper_mining_hammer', 'gtceu:iron_mining_hammer',
  'gtceu:wrought_iron_mining_hammer', 'gtceu:bronze_mining_hammer',
  'gtceu:lp_steam_solid_boiler', 'gtceu:lp_steam_miner',
  'gtceu:lp_steam_solar_boiler', 'gtceu:lp_steam_alloy_smelter',
  'gtceu:lp_steam_furnace', 'gtceu:lp_steam_macerator',
  'gtceu:lp_steam_forge_hammer', 'gtceu:lp_steam_rock_crusher',
  'gtceu:lp_steam_liquid_boiler', 'gtceu:lp_steam_compressor',
  'gtceu:lp_steam_extractor',

  // AE2
  'ae2:nether_quartz_pickaxe', 'ae2:certus_quartz_pickaxe',
  'ae2:fluix_pickaxe', 'ae2:fluix_upgrade_smithing_template',

  // Plushies
  'nenus_pop_plushies:saint_valentines_miku_plushie',
  'nenus_pop_plushies:lunar_new_year_miku_plushie',
  'nenus_pop_plushies:mr_incredible_gassy_plush',
  'nenus_pop_plushies:teemo_plushie',
  'nenus_pop_plushies:shin_chan_dancing_plushie',

  // Excessive Utilities
  'excessive_utilities:division_sigil', 'excessive_utilities:biome_marker',
  'excessive_utilities:creative_energy_source', 'excessive_utilities:culinary_generator',
  'excessive_utilities:death_generator', 'excessive_utilities:disenchantment_generator',
  'excessive_utilities:ender_generator', 'excessive_utilities:explosive_generator',
  'excessive_utilities:frosty_generator', 'excessive_utilities:furnace_generator',
  'excessive_utilities:halitosis_generator', 'excessive_utilities:heated_redstone_generator',
  'excessive_utilities:magmatic_generator', 'excessive_utilities:nether_star_generator',
  'excessive_utilities:overclocked_generator', 'excessive_utilities:pink_generator',
  'excessive_utilities:potion_generator', 'excessive_utilities:rainbow_generator',
  'excessive_utilities:slimy_generator', 'excessive_utilities:survivalist_generator',
  'excessive_utilities:creative_mill', 'excessive_utilities:dragon_egg_mill',
  'excessive_utilities:fire_mill', 'excessive_utilities:lava_mill',
  'excessive_utilities:lunar_panel', 'excessive_utilities:manual_mill',
  'excessive_utilities:solar_panel', 'excessive_utilities:water_mill',
  'excessive_utilities:wind_mill'
]

const regexHidden = [
  /gtceu:(diamond|iron|rose_gold|aluminium|titanium|flint)_(pickaxe|axe|shovel|mining_hammer|hoe|sword|scythe|hammer|butchery_knife|knife|crowbar|screwdriver|saw|wrench|wire_cutter|file|spade)/,
  /gtceu:(lv|mv|hv|iv|ev)_(diamond|iron|rose_gold|aluminium|titanium)_(chainsaw|drill|buzzsaw|screwdriver|wrench|wire_cutter)/,
  /ae2:(nether_quartz|certus_quartz|fluix)_(pickaxe|axe|shovel|hoe|sword|spade)/,
  /excessive_utilities:.*_(generator|mill)/,
  /excessive_utilities:(solar_panel|lunar_panel|compressed_.*|biome_marker)/
]

// Her sekmeyi tek tek dolaş ve kaldır
const tabs = [
  'minecraft:combat', 'minecraft:tools', 'minecraft:functional_blocks',
  'gtceu:tools_and_machines', // GTCEu'nun gerçek tab id'sini kontrol et
  'ae2:main'
]

tabs.forEach(tabId => {
  StartupEvents.modifyCreativeTab(tabId, event => {
    hide.forEach(id => event.remove(id))
    regexHidden.forEach(re => event.remove(Ingredient.of(re)))
  })
})