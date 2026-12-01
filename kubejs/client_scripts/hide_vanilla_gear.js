RecipeViewerEvents.removeEntries('item', event => {
  const hiddenItems = [
    'minecraft:furnace',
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
    'gtceu:copper_mining_hammer',
    'gtceu:iron_mining_hammer',
    'gtceu:wrought_iron_mining_hammer',
    'gtceu:bronze_mining_hammer',
    'minecraft:netherite_scrap',
    'nenus_pop_plushies:mr_incredible_gassy_plush',
    'ae2:nether_quartz_pickaxe',
    'ae2:certus_quartz_pickaxe',
    'ae2:fluix_pickaxe',
    'ae2:fluix_upgrade_smithing_template',
    'minecraft:ancient_debris',
  ]

  const baseTools = 'pickaxe|axe|shovel|mining_hammer|hoe|sword|scythe|hammer|butchery_knife|knife|crowbar|screwdriver|saw|wrench|wire_cutter|file|spade'
  const allToolsRegex = new RegExp(
    `^(gtceu:(diamond|iron|rose_gold|aluminium|titanium|flint)|ae2:(nether_quartz|certus_quartz))_(${baseTools})$|^ae2:fluix_(${baseTools}|upgrade_smithing_template)$`
  )
  const gtTools = /^gtceu:(lv|mv|hv|iv|ev)_(diamond|iron|rose_gold|aluminium|titanium)_(chainsaw|drill|buzzsaw|screwdriver|wrench|wire_cutter)$/
  const excessiveUtilitiesItems = /^excessive_utilities:/

  hiddenItems.forEach(id => event.remove(id))
  ;[allToolsRegex, gtTools, excessiveUtilitiesItems].forEach(rx => event.remove(rx))
})