RecipeViewerEvents.addEntries('item', event => {
  // KubeJS board'lar
  if (Item.exists('kubejs:casein_circuit_board')) event.add('kubejs:casein_circuit_board')
  if (Item.exists('kubejs:casein_printed_circuit_board')) event.add('kubejs:casein_printed_circuit_board')

  // GTCEu casein plastic formları (yalnızca mevcut olanlar)
  const forms = [
    'ingot', 'plate', 'foil', 'rod', 'ring', 'gear', 'bolt', 'screw', 'bucket'
  ]
  forms.forEach(f => {
    const id = `gtceu:casein_plastic_${f}`
    if (Item.exists(id)) {
      event.add(id)
    }
  })

})
