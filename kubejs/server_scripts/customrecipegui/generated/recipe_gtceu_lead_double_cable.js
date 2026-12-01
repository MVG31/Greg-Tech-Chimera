// [customrecipe] type=Shapeless 3x3 | out=gtceu:lead_double_cable | in=gtceu:lead_double_wire,gtceu:casein_plastic_plate
ServerEvents.recipes(event => {
  event.shapeless('1x gtceu:lead_double_cable', [
    'gtceu:lead_double_wire',
    'gtceu:casein_plastic_plate'
  ])
})
