const randomBS = [
  'minecraft:stone_sword',
  'minecraft:stone_pickaxe',
  'minecraft:stone_axe',
  'minecraft:stone_shovel',
  'minecraft:stone_hoe',
  'minecraft:iron_sword',
  'minecraft:iron_pickaxe',
  'minecraft:iron_axe',
  'minecraft:iron_shovel',
  'minecraft:iron_hoe',
  'minecraft:golden_sword',
  'minecraft:golden_pickaxe',
  'minecraft:golden_axe',
  'minecraft:golden_shovel',
  'minecraft:golden_hoe',
  'minecraft:diamond_sword',
  'minecraft:diamond_pickaxe',
  'minecraft:diamond_axe',
  'minecraft:diamond_shovel',
  'minecraft:diamond_hoe',
  'minecraft:netherite_sword',
  'minecraft:netherite_pickaxe',
  'minecraft:netherite_axe',
  'minecraft:netherite_shovel',
  'minecraft:netherite_hoe',
  'minecraft:netherite_scrap',
  'minecraft:ancient_debris',
  'minecraft:furnace',
  'gtceu:copper_mining_hammer',
  'gtceu:iron_mining_hammer',
  'gtceu:wrought_iron_mining_hammer',
  'gtceu:bronze_mining_hammer',
  'ae2:nether_quartz_pickaxe',
  'ae2:certus_quartz_pickaxe',
  'ae2:fluix_pickaxe',
  'ae2:fluix_upgrade_smithing_template',
  'nenus_pop_plushies:mr_incredible_gassy_plush',
  'excessive_utilities:division_sigil',
  'excessive_utilities:biome_marker',
  'excessive_utilities:resonator'
]

const exuRemovedIds = [
  // Generators
  'excessive_utilities:creative_energy_source',
  'excessive_utilities:culinary_generator',
  'excessive_utilities:death_generator',
  'excessive_utilities:disenchantment_generator',
  'excessive_utilities:ender_generator',
  'excessive_utilities:explosive_generator',
  'excessive_utilities:frosty_generator',
  'excessive_utilities:furnace_generator',
  'excessive_utilities:halitosis_generator',
  'excessive_utilities:heated_redstone_generator',
  'excessive_utilities:magmatic_generator',
  'excessive_utilities:nether_star_generator',
  'excessive_utilities:overclocked_generator',
  'excessive_utilities:pink_generator',
  'excessive_utilities:potion_generator',
  'excessive_utilities:rainbow_generator',
  'excessive_utilities:slimy_generator',
  'excessive_utilities:survivalist_generator',

  // Mills & Panels
  'excessive_utilities:creative_mill',
  'excessive_utilities:dragon_egg_mill',
  'excessive_utilities:fire_mill',
  'excessive_utilities:lava_mill',
  'excessive_utilities:lunar_panel',
  'excessive_utilities:manual_mill',
  'excessive_utilities:solar_panel',
  'excessive_utilities:water_mill',
  'excessive_utilities:wind_mill'
]

const baseTools = 'pickaxe|axe|shovel|mining_hammer|hoe|sword|scythe|hammer|butchery_knife|knife|crowbar|screwdriver|saw|wrench|wire_cutter|file|spade'

const allToolsRegex = new RegExp(
  `^(gtceu:(diamond|iron|rose_gold|aluminium|titanium|flint)|ae2:(nether_quartz|certus_quartz))_(${baseTools})$|^ae2:fluix_(${baseTools}|upgrade_smithing_template)$`
)
const gtTools = /^gtceu:(lv|mv|hv|iv|ev)_(diamond|iron|rose_gold|aluminium|titanium)_(chainsaw|drill|buzzsaw|screwdriver|wrench|wire_cutter)$/
const exuRegex = /^excessive_utilities:(.*_generator|.*_mill|solar_panel|lunar_panel|compressed_.*|biome_marker)$/

const allRemoveRegexes = [allToolsRegex, gtTools, exuRegex]

const EXU_MOD_ID = 'excessive_utilities'

// ============ TARİFLER ============
ServerEvents.recipes(event => {
  const outputsToRemove = [
    'minecraft:furnace',
    'minecraft:blast_furnace',
    'minecraft:furnace_minecart',
    'gtceu:lp_steam_solid_boiler',
    'gtceu:lp_steam_miner',
    'gtceu:lp_steam_solar_boiler',
    'gtceu:lp_steam_alloy_smelter',
    'gtceu:lp_steam_furnace',
    'gtceu:lp_steam_macerator',
    'gtceu:lp_steam_forge_hammer',
    'gtceu:lp_steam_rock_crusher',
    'gtceu:lp_steam_liquid_boiler',
    'gtceu:lp_steam_compressor',
    'gtceu:lp_steam_extractor',
    'nenus_pop_plushies:saint_valentines_miku_plushie',
    'nenus_pop_plushies:lunar_new_year_miku_plushie',
    'nenus_pop_plushies:mr_incredible_gassy_plush',
    'nenus_pop_plushies:teemo_plushie',
    'nenus_pop_plushies:shin_chan_dancing_plushie',
    'minecraft:trial_spawner',
    'minecraft:crafter',
    'minecraft:turtle_helmet'
  ]

  outputsToRemove.forEach(id => event.remove({ output: id }))
  randomBS.forEach(item => event.remove({ output: item }))
  exuRemovedIds.forEach(id => {
    event.remove({ output: id })
    event.remove({ input: id })
  })
  allRemoveRegexes.forEach(rx => event.remove({ output: rx }))
  event.remove({ input: exuRegex })

  // excessive_utilities modunun TÜM tariflerini nükleer şekilde sil
  event.remove({ mod: EXU_MOD_ID })
  event.remove({ input: `@${EXU_MOD_ID}` })
  event.remove({ output: `@${EXU_MOD_ID}` })
})

// ============ TAG'LER (excessive_utilities tamamen kopuyor) ============
ServerEvents.tags('item', event => {
  event.removeAllTagsFrom(`@${EXU_MOD_ID}`)
})

ServerEvents.tags('block', event => {
  event.removeAllTagsFrom(`@${EXU_MOD_ID}`)
})

// ============ EMI / JEI GİZLEME ============
RecipeViewerEvents.removeEntries('item', event => {
  randomBS.forEach(id => event.remove(id))
  exuRemovedIds.forEach(id => event.remove(id))
  allRemoveRegexes.forEach(rx => event.remove(rx))
})

// ============ LOOT ============
const allowedIngots = [
  'minecraft:copper_ingot',
  'minecraft:iron_ingot'
]
const allowedPattern = allowedIngots.join('|')
const blockedIngotRegex = new RegExp(`^(?!(${allowedPattern})$).*_ingot$`)

LootJS.modifiers(event => {
  const globalMod = event.addTableModifier(/.*/)
  globalMod.removeLoot(randomBS)
  globalMod.removeLoot(exuRemovedIds)
  allRemoveRegexes.forEach(rx => globalMod.removeLoot(rx))

  event
    .addTableModifier(/.*:chests\/.*/)
    .removeLoot(blockedIngotRegex)
})

// ============ ETKİLEŞİMLER ============
BlockEvents.rightClicked('minecraft:furnace', event => {
  event.player.setStatusMessage('He is a retired furnace, all he wants to do now is rest.')
  event.cancel()
})

BlockEvents.rightClicked('minecraft:blast_furnace', event => {
  event.player.setStatusMessage('She is a retired blast furnace, all she wants to do now is rest.')
  event.cancel()
})