// [customrecipe] type=Shapeless 3x3 | out=gtceu:red_alloy_single_cable | in=gtceu:red_alloy_single_wire,gtceu:casein_plastic_plate
ServerEvents.recipes(event => {
  event.shapeless('1x gtceu:red_alloy_single_cable', [
    'gtceu:red_alloy_single_wire',
    'gtceu:casein_plastic_plate'
  ])
})
