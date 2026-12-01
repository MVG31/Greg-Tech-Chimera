RecipeViewerEvents.addEntries('item', event => {
  const chemicalItems = [
    'gtceu:manganese_sulfide_dust',
    'gtceu:manganese_oxide_dust',
    'gtceu:manganese_ingot',
    'gtceu:nickel_sulfide_dust',
    'gtceu:nickel_oxide_dust',
    'gtceu:nickel_ingot',
    'gtceu:gallium_oxide_dust',
    'gtceu:gallium_ingot',
    'gtceu:indium_oxide_dust',
    'gtceu:indium_ingot',
    'gtceu:tantalite_dust',
    'gtceu:tantalum_niobium_oxide_dust',
    'gtceu:primitive_greenhouse2'
  ]

  chemicalItems.forEach(id => {
    if (Item.exists(id)) event.add(id)
  })
})
