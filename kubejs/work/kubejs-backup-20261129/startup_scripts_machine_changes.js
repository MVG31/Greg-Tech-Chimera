GTCEuStartupEvents.registry(''gtceu:recipe_type'', event => {
  event.create(''electric_ore_process_blast_furnace'')
    .category(''misc'')
    .setEUIO(''in'')
    .setMaxIOSize(6, 6, 3, 3) // itemIn, itemOut, fluidIn, fluidOut
})
