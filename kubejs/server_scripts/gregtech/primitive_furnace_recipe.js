const PrimitiveFurnaceDataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')

// Smelting recepteleri genelde vanilla ID verir, GTCEU ID'yi vermez
const PRIMITIVE_FURNACE_ALLOWED_RESULTS = [
  // Vanilla
  'minecraft:copper_ingot',
  'minecraft:stone',
  'minecraft:gold_ingot',
  'minecraft:iron_ingot',
  'minecraft:netherite_scrap',
  
  // GTCEU - eğer bir mod smelting'te GTCEU ID veriyorsa (nadir)
  'gtceu:tin_ingot',
  'gtceu:lead_ingot',
  'gtceu:silver_ingot',
  'gtceu:bismuth_ingot',
  'gtceu:zinc_ingot',
  'gtceu:firebrick',
  'gtceu:fire_brick',  // alternatif isim
]

function isPrimitiveFurnaceRecipeAllowed(resultId) {
  return PRIMITIVE_FURNACE_ALLOWED_RESULTS.indexOf(resultId) !== -1
}

function addPrimitiveFurnaceSmeltingRecipe(event, recipe, counts) {
  counts.sourceId = String(recipe.getId())

  try {
    counts.sourceIngredients = recipe.getOriginalRecipeIngredients()
    if (!counts.sourceIngredients || counts.sourceIngredients.size() !== 1) {
      counts.skipped++
      return
    }

    counts.sourceIngredient = counts.sourceIngredients.get(0)
    counts.resultJson = recipe.json.get('result')
    if (!counts.resultJson) {
      counts.skipped++
      return
    }

    counts.resultCount = 1
    if (counts.resultJson.isJsonObject()) {
      counts.idElement = counts.resultJson.get('id')
      if (!counts.idElement) {
        counts.skipped++
        return
      }
      counts.resultId = counts.idElement.getAsString()
      counts.countElement = counts.resultJson.get('count')
      if (counts.countElement) counts.resultCount = counts.countElement.getAsInt()
    } else {
      counts.resultId = counts.resultJson.getAsString()
    }

    counts.resultStack = Item.of(counts.resultId)
    if (counts.resultStack.isEmpty()) {
      counts.skipped++
      return
    }

    if (counts.resultStack.get(PrimitiveFurnaceDataComponents.FOOD)) {
      counts.foodExcluded++
      return
    }

    if (!isPrimitiveFurnaceRecipeAllowed(counts.resultId)) {
      counts.ruleExcluded++
      return
    }

    counts.output = `${counts.resultCount}x ${counts.resultId}`
    counts.recipeId = counts.sourceId.replace(':', '/')

    event.recipes.gtceu.primitive_furnace(`kubejs:primitive_furnace/smelting/${counts.recipeId}`)
      .itemInputs(Ingredient.of(counts.sourceIngredient, 1), '#kubejs:primitive_furnace_fuels')
      .itemOutputs(counts.output)
      .duration(300)

    counts.added++
  } catch (error) {
    counts.skipped++
  }
}

ServerEvents.tags('item', event => {
  const fuels = [
    'gtceu:small_coal_dust',
    'gtceu:small_charcoal_dust',
    'minecraft:oak_log',
    'minecraft:spruce_log',
    'minecraft:acacia_log',
    'minecraft:dark_oak_log',
    'minecraft:birch_log',
    'minecraft:mangrove_log',
    'minecraft:jungle_log',
    'minecraft:cherry_log',
    'gtceu:rubber_log',
    'ad_astra:glacian_log',
  ]
  fuels.forEach(f => event.add('kubejs:primitive_furnace_fuels', f))
})

ServerEvents.recipes(event => {
  event.shaped(
    'gtceu:primitive_furnace',
    [
      ' M ',
      'MSM',
      ' M '
    ],
    {
      M: 'minecraft:mud_bricks',
      S: 'minecraft:smoker'
    }
  ).id('kubejs:primitive_furnace_controller')

  event.remove({ output: 'gtceu:coal_dust', type: 'minecraft:crafting' })
  event.remove({ output: 'gtceu:charcoal_dust', type: 'minecraft:crafting' })

  event.shapeless('gtceu:coal_dust', ['minecraft:coal'])
    .id('kubejs:primitive_furnace/coal_dust')
  event.shapeless('gtceu:charcoal_dust', ['minecraft:charcoal'])
    .id('kubejs:primitive_furnace/charcoal_dust')

  const counts = { added: 0, skipped: 0, foodExcluded: 0, ruleExcluded: 0 }

  event.forEachRecipe({ type: 'minecraft:smelting' }, recipe => {
    addPrimitiveFurnaceSmeltingRecipe(event, recipe, counts)
  })

  console.info(
    `Primitive Furnace: added=${counts.added} skipped=${counts.skipped} ` +
    `foodExcluded=${counts.foodExcluded} ruleExcluded=${counts.ruleExcluded}`
  )
})