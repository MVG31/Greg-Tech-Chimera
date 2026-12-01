// [customrecipe] type=Shapeless 3x3 | out=gtceu:red_alloy_octal_cable | in=gtceu:red_alloy_octal_wire,gtceu:casein_plastic_plate
ServerEvents.recipes(event => {
  event.shapeless('1x gtceu:red_alloy_octal_cable', [
    'gtceu:red_alloy_octal_wire',
    'gtceu:casein_plastic_plate',
    'gtceu:casein_plastic_plate',
    'gtceu:casein_plastic_plate'
  ])
})
