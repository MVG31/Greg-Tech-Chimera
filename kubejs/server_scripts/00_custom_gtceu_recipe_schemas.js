// Attach GTCEu's machine recipe schema to KubeJS-defined recipe types.
// GTCEu registers these types from startup scripts, after its built-in schema scan.
ServerEvents.recipeSchemaRegistry(event => {
  const GTRecipeSchema = Java.loadClass('com.gregtechceu.gtceu.integration.kjs.recipe.GTRecipeSchema')
  const schema = GTRecipeSchema.SCHEMA
  const RecipeSchemaRegistry = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchemaRegistry')
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const ids = [
    'gtceu:advanced_greenhouse',
    'gtceu:primitive_greenhouse2',
    'gtceu:bloomery',
    'gtceu:pit_kiln_foundry',
    'gtceu:electric_ore_process_blast_furnace',
    'gtceu:primitive_furnace'
  ]

  ids.forEach(id => {
    try {
      event.register(ResourceLocation.parse(id), schema)
      console.info(`[KubeJS:GTCEu schema] Registered ${id}`)
    } catch (e) {
      console.error(`[KubeJS:GTCEu schema] Failed to register ${id}: ${e}`)
    }
  })
})
