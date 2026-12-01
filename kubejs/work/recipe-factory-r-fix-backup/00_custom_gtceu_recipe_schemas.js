// KubeJS only exposes GTCEu recipe builders when a recipe schema exists.
// These custom machine types use the same item/fluid/duration/EU fields as
// GTCEu's primitive blast furnace recipe schema.
ServerEvents.recipeSchemaRegistry(event => {
  const gtceu = event.namespace('gtceu')
  const parent = 'gtceu:primitive_blast_furnace'

  ;[
    'advanced_greenhouse',
    'primitive_greenhouse2',
    'bloomery',
    'pit_kiln_foundry',
    'electric_ore_process_blast_furnace'
  ].forEach(id => gtceu.withExistingParent(id, parent))
})
