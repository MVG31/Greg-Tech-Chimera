// [customrecipe] type=Compacting | out=kubejs:casein_printed_circuit_board | in=kubejs:casein_circuit_board,gtceu:lead_foil,minecraft:name_tag | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.compacting(
    [
      'kubejs:casein_printed_circuit_board'
    ],
    [
      'kubejs:casein_circuit_board',
      'gtceu:lead_foil',
      'gtceu:lead_foil',
      'gtceu:lead_foil',
      'gtceu:lead_foil',
      'minecraft:name_tag'
    ]
  ).heated()
})
