// [customrecipe] type=Pressing | out=gtceu:casein_plastic_plate | in=gtceu:casein_plastic_ingot
ServerEvents.recipes(event => {
  event.recipes.create.pressing(
    ['gtceu:casein_plastic_plate'],
    'gtceu:casein_plastic_ingot'
  )
})
