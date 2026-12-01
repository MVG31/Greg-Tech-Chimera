// [customrecipe] type=Mixing | out=kubejs:casein_circuit_board | in=gtceu:casein_plastic_plate,Fluid(gtceu:hydrochloric_acid,250) | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      'kubejs:casein_circuit_board'
    ],
    [
      'gtceu:casein_plastic_plate',
      Fluid.of('gtceu:hydrochloric_acid', 250)
    ]
  ).heated()
})
