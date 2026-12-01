// [customrecipe] type=Shapeless 3x3 | out=gtceu:lead_quadruple_cable | in=gtceu:lead_quadruple_wire,gtceu:casein_plastic_plate
ServerEvents.recipes(event => {
  event.shapeless('1x gtceu:lead_quadruple_cable', [
    'gtceu:lead_quadruple_wire',
    'gtceu:casein_plastic_plate',
    'gtceu:casein_plastic_plate'
  ])
})
