// [customrecipe] type=Shapeless 3x3 | out=gtceu:lead_single_cable | in=gtceu:lead_single_wire,gtceu:casein_plastic_plate
ServerEvents.recipes(event => {
  event.shapeless('1x gtceu:lead_single_cable', [
    'gtceu:lead_single_wire',
    'gtceu:casein_plastic_plate'
  ])
})
